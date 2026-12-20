import { i18n } from '../i18n'
import { primaryUrl } from '../primaryUrl'

export const primaryUrlTask = primaryUrl.setupTask('important', {
  reason: i18n(
    'Choose the address n8n uses for the links in its emails and, until you choose a Webhooks address, for your webhook URLs',
  ),
})
