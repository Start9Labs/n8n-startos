import { i18n } from './i18n'

// Here we define any constants or functions that are shared by multiple components
// throughout the package codebase.

export const uiPort = 5678

// The webhook-only listener. It is a separate port because StartOS routes a
// binding by (hostname, internal port) and cannot match on a URL path, so the
// only way to publish webhooks without publishing the editor is to give them a
// port of their own that forwards just those routes.
//
// Not 5679: that is n8n's own task-runner broker (N8N_RUNNERS_BROKER_PORT,
// bound to 127.0.0.1 because N8N_RUNNERS_MODE defaults to 'internal'). The
// subcontainers of a service share one network namespace, so a second listener
// on the same port fails with EADDRINUSE rather than shadowing it.
export const webhooksPort = 5680

// n8n stores its SQLite database, encryption key, config, and binary data under
// N8N_USER_FOLDER. The 'main' volume is mounted here so all of it persists.
export const dataDir = '/data'

// Host id (the `sdk.MultiHost.of` group) — distinct from the interface id
// exported on it.
//
// The Webhooks interface gets a host of its own rather than a second binding on
// `ui-multi`: a public domain belongs to a host but is enabled per binding, so
// sharing a host would leave the domain present — and one click from enabled —
// on the Web UI binding too.
export const uiHostId = 'ui-multi'
export const uiInterfaceId = 'ui'
export const webhooksHostId = 'webhooks-multi'
export const webhooksInterfaceId = 'webhooks'

export const webhookRegistrationWarning = i18n(
  'If the webhook address changes, external services may keep calling the old address even after n8n restarts. Check which address each service uses before removing the old one.',
)
