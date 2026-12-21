import { configJson } from '../fileModels/config.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { webhookRegistrationWarning } from '../utils'

// Set Webhooks URL is a select over the interface's addresses and offers no
// empty option, so it cannot undo itself. Removing the address from the
// interface would also drop it — the choice stops resolving the moment its
// hostname is not published — but that takes the address out of use for
// anything else pointing at it. This clears the choice and leaves the
// addresses alone.
export const clearWebhooksUrl = sdk.Action.withoutInput(
  'clear-webhooks-url',

  async ({ effects }) => {
    const chosen = await configJson.read((c) => c.webhooksUrl).const(effects)
    return {
      name: i18n('Clear Webhooks URL'),
      description: chosen
        ? i18n(
            'Stop advertising the webhooks on a Webhooks address and go back to the Web UI address. n8n restarts to apply the change.',
          )
        : i18n(
            'n8n is already advertising its webhooks on the Web UI address, so there is nothing to clear.',
          ),
      warning: chosen ? webhookRegistrationWarning : null,
      allowedStatuses: 'any',
      group: null,
      visibility: 'enabled',
    }
  },

  async ({ effects }) => {
    // update, not merge: merge keeps a field its patch omits, so it could not
    // remove this one.
    await configJson.update(effects, (current) =>
      current ? { ...current, webhooksUrl: undefined } : current,
    )
  },
)
