import { T } from '@start9labs/start-sdk'
import { configJson } from './fileModels/config.json'
import { i18n } from './i18n'
import { primaryUrl } from './primaryUrl'
import { sdk } from './sdk'
import { planCredentialSync, SYNC_ENV, SYNC_SCRIPT } from './syncCredentials'
import { webhooksUrl } from './webhooksUrl'
import { dataDir, uiPort, webhooksPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting n8n!'))

  const config = await configJson.read().const(effects)

  const env: Record<string, string> = {
    N8N_USER_FOLDER: dataDir,
    N8N_PORT: String(uiPort),
    N8N_PROTOCOL: 'http',
    // StartOS fronts the UI with its own reverse proxy and exposes it over
    // plain HTTP (Tor .onion, LAN IP). A Secure-flagged auth cookie would
    // never be sent back over those, so logins would silently fail.
    N8N_SECURE_COOKIE: 'false',
    // That proxy adds X-Forwarded-For. Telling n8n there is one hop makes
    // Express take the client address from it; otherwise every request looks
    // like it came from the proxy, and express-rate-limit logs
    // ERR_ERL_UNEXPECTED_X_FORWARDED_FOR on the rate-limited login route.
    N8N_PROXY_HOPS: '1',
    N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS: 'true',
    N8N_DIAGNOSTICS_ENABLED: 'false',
    N8N_VERSION_NOTIFICATIONS_ENABLED: 'false',
    N8N_PERSONALIZATION_ENABLED: 'false',
    // SQLite is fixed. Adding a PostgreSQL path is a migration story for
    // existing installs, not just an env var.
    DB_TYPE: 'sqlite',
    DB_SQLITE_DATABASE: `${dataDir}/database.sqlite`,
    GENERIC_TIMEZONE: 'UTC',
    TZ: 'UTC',
  }

  if (config?.chatHub) env.N8N_ENABLED_MODULES = 'chat-hub'

  // Without these, n8n builds its public links from N8N_PROTOCOL/N8N_HOST/
  // N8N_PORT — http://localhost:5678 behind the StartOS proxy.
  //
  // The two are chosen separately. The editor base is always a Web UI address:
  // it also builds the OAuth redirect, the JWKS URI, the SSO callbacks and the
  // password-reset link, none of which belong on a webhook-only host. The
  // webhook base follows the Webhooks choice when there is one, and falls back
  // to the editor base so that an install which has never chosen still shows a
  // real address rather than n8n's localhost default.
  const editorBaseUrl = await primaryUrl.bestUsable(effects).const()
  const webhookBaseUrl =
    (await webhooksUrl.bestUsable(effects).const()) ?? editorBaseUrl
  // n8n can retain provider registrations when the webhook base changes.
  if (webhookBaseUrl) env.N8N_WEBHOOK_URL = webhookBaseUrl
  if (editorBaseUrl) env.N8N_EDITOR_BASE_URL = editorBaseUrl

  // SMTP enables n8n's email features — most importantly the "Forgot password"
  // reset flow. Resolved from the Configure SMTP action (system or custom).
  let smtp: T.SmtpValue | null = null
  if (config?.smtp?.selection === 'system') {
    smtp = await sdk.getSystemSmtp(effects).const()
    if (smtp && config.smtp.value.customFrom) {
      smtp.from = config.smtp.value.customFrom
    }
  } else if (config?.smtp?.selection === 'custom') {
    const { host, from, username, password, security } =
      config.smtp.value.provider.value
    smtp = {
      host,
      port: Number(security.value.port),
      from,
      username,
      password: password ?? null,
      security: security.selection,
    }
  }
  if (smtp) {
    Object.assign(env, {
      N8N_EMAIL_MODE: 'smtp',
      N8N_SMTP_HOST: smtp.host,
      N8N_SMTP_PORT: String(smtp.port),
      N8N_SMTP_USER: smtp.username,
      N8N_SMTP_PASS: smtp.password ?? '',
      N8N_SMTP_SENDER: smtp.from,
      N8N_SMTP_SSL: smtp.security === 'tls' ? 'true' : 'false',
      N8N_SMTP_STARTTLS: smtp.security === 'starttls' ? 'true' : 'false',
    })
  }

  // The credentials of the services Connect Local Services connected.
  const credentialSync = await planCredentialSync(
    effects,
    config?.connectedServices ?? [],
  )

  const n8nContainer = sdk.SubContainer.of(
    effects,
    { imageId: 'n8n' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.main,
      subpath: null,
      mountpoint: dataDir,
      readonly: false,
    }),
    'n8n-sub',
  )

  // The Webhooks listener. It mounts no volume and reads no config: it holds no
  // credential, no workflow data and nothing of the user's, so there is nothing
  // here to back up, nothing to lose on uninstall, and nothing for a bug in it
  // to corrupt. Its whole behaviour is the packaged rule set.
  const webhooksProxySub = sdk.SubContainer.of(
    effects,
    { imageId: 'webhooks-proxy' },
    sdk.Mounts.of().mountAssets({
      subpath: 'webhooks-nginx.conf',
      mountpoint: '/etc/nginx/conf.d/default.conf',
      type: 'file',
    }),
    'webhooks-proxy-sub',
  )

  return sdk.Daemons.of(effects)
    .addOneshot('chown', {
      subcontainer: n8nContainer,
      exec: {
        // The volume is owned by root; n8n's image runs as the `node` user and
        // must own its data directory to write the database and config.
        command: ['chown', '-R', 'node:node', dataDir],
        user: 'root',
      },
      requires: [],
    })
    .addOneshot('sync-credentials', {
      subcontainer: n8nContainer,
      exec: {
        command: ['node', '-e', SYNC_SCRIPT],
        user: 'node',
        env: { ...env, [SYNC_ENV]: credentialSync },
      },
      requires: ['chown'],
    })
    .addDaemon('primary', {
      subcontainer: n8nContainer,
      exec: {
        command: sdk.useEntrypoint(),
        env,
      },
      ready: {
        display: i18n('Web Interface'),
        gracePeriod: 60_000,
        // checkWebUrl treats the readiness endpoint's 503 as success.
        fn: async () => {
          const ready = await fetch(
            `http://127.0.0.1:${uiPort}/healthz/readiness`,
            { signal: AbortSignal.timeout(1000) },
          )
            .then(async (response) => {
              await response.text()
              return response.ok
            })
            .catch(() => false)

          return ready
            ? { result: 'success', message: i18n('n8n is ready') }
            : { result: 'failure', message: i18n('n8n is not ready') }
        },
      },
      requires: ['sync-credentials'],
    })
    .addDaemon('webhooks-proxy', {
      subcontainer: webhooksProxySub,
      exec: {
        // Named explicitly rather than through the image entrypoint: the nginx
        // entrypoint only substitutes templates and execs its arguments, and
        // this package has no templates to substitute.
        command: ['nginx', '-g', 'daemon off;'],
      },
      ready: {
        display: i18n('Webhooks'),
        gracePeriod: 30_000,
        // Probes the root, which the rule set denies, and requires the denial.
        // It never touches /webhook/ or any path a workflow owns, so checking
        // health cannot start an execution, send mail or create a record.
        //
        // What a 404 proves is that this listener is up and refusing. It says
        // nothing about whether a webhook is registered or a workflow runs —
        // the root would answer 200 from n8n's editor if the allow-list ever
        // stopped being applied, so a widened listener fails here rather than
        // passing quietly.
        fn: async () => {
          const denied = await fetch(`http://127.0.0.1:${webhooksPort}/`, {
            signal: AbortSignal.timeout(1000),
          })
            .then(async (response) => {
              await response.text()
              return response.status
            })
            .catch(() => null)

          return denied === 404
            ? {
                result: 'success',
                message: i18n('The Webhooks listener is running'),
              }
            : {
                result: 'failure',
                message: i18n(
                  'The Webhooks listener is not refusing requests as it should, so it is not serving webhooks either',
                ),
              }
        },
      },
      // After n8n, never before: the proxy forwards to n8n's port, and starting
      // first would only produce a run of refused connections at boot.
      requires: ['primary'],
    })
})
