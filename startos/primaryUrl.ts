import { configJson } from './fileModels/config.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { uiHostId, uiInterfaceId, webhookRegistrationWarning } from './utils'

export const primaryUrl = sdk.setupPrimaryUrl({
  id: 'set-primary-url',
  hostId: uiHostId,
  interfaceId: uiInterfaceId,
  metadata: {
    name: i18n('Set Primary URL'),
    description: i18n(
      'Choose which Web UI address n8n should treat as its own. It is used for the links in the emails n8n sends, for the OAuth redirect URL you register with a provider, and for the webhook URLs shown in the editor unless you have chosen a Webhooks address instead.',
    ),
    warning: webhookRegistrationWarning,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: { name: i18n('Primary URL'), description: null },
  get: configJson.read((c) => c.primaryUrl),
  set: (effects, url) => configJson.merge(effects, { primaryUrl: url }),
})
