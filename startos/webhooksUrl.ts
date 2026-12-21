import { configJson } from './fileModels/config.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  webhookRegistrationWarning,
  webhooksHostId,
  webhooksInterfaceId,
} from './utils'

// The address n8n puts in the production webhook URLs it shows in the editor.
// n8n builds its form, Wait-resume, MCP and test URLs from it too, and the
// Webhooks interface serves none of those.
// Separate from the Web UI's own primary URL because the two answer to
// different audiences: this one is copied into an outside service, and the
// other is where a person signs in.
//
// `fallback: false` is what makes the choice meaningful. With the default the
// helper would answer with a preferred address whenever nothing was stored, and
// the Webhooks interface's preferred address is a LAN one — so n8n would
// advertise a URL the owner never picked. Instead this resolves to null until
// the owner chooses, and setupMain falls back to the Web UI URL itself.
//
// No task is raised for it. Nothing breaks while it is unset: n8n advertises
// the webhooks on the Web UI address, exactly as it did before this interface
// existed.
export const webhooksUrl = sdk.setupPrimaryUrl({
  id: 'set-webhooks-url',
  hostId: webhooksHostId,
  interfaceId: webhooksInterfaceId,
  metadata: {
    name: i18n('Set Webhooks URL'),
    description: i18n(
      'Choose which Webhooks address n8n puts in the production webhook URLs it shows in the editor, so a copy of one works for the service calling in. The Web UI keeps its own address for the editor, the OAuth redirect and the links in emails. n8n restarts to apply the change.',
    ),
    warning: `${i18n(
      'Besides production webhook URLs, n8n builds its form links, the resume and approval links of waiting workflows, MCP server URLs and test URLs from this address. The Webhooks interface answers only production webhooks, so those links stop working. Leave this unset while a workflow relies on any of them.',
    )}\n\n${webhookRegistrationWarning}`,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: { name: i18n('Webhooks URL'), description: null },
  get: configJson.read((c) => c.webhooksUrl),
  set: (effects, url) => configJson.merge(effects, { webhooksUrl: url }),
  fallback: false,
})
