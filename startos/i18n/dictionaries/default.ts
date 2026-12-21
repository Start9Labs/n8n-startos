export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting n8n!': 0,
  'Web Interface': 1,
  'n8n is ready': 2,
  'n8n is not ready': 3,

  // interfaces.ts
  'Web UI': 4,
  'The n8n workflow automation editor': 5,

  // actions/manageSmtp.ts
  'Configure SMTP': 6,
  'Add an SMTP server so n8n can send email — most importantly the password-reset message behind the "Forgot password" link on the login screen. Without SMTP, that link cannot work.': 7,

  // actions/resetOwnerPassword.ts
  'Reset Owner Password': 8,
  'Generate a new password for the n8n owner account — use this if you are locked out and have not set up SMTP password resets. Your workflows, credentials, and any other user accounts are left untouched.': 9,
  'Owner Password Reset': 10,
  'Sign in to n8n with the new owner password below. It is shown only once — copy it now.': 11,
  'Replaces the n8n owner account password. The current password stops working, and the new one is shown only once.': 15,

  // primaryUrl.ts, init/primaryUrlTask.ts
  'Set Primary URL': 12,
  'Primary URL': 13,
  'Choose which Web UI address n8n should treat as its own. It is used for the links in the emails n8n sends, for the OAuth redirect URL you register with a provider, and for the webhook URLs shown in the editor unless you have chosen a Webhooks address instead.': 14,
  'Choose the address n8n uses for the links in its emails and, until you choose a Webhooks address, for your webhook URLs': 16,

  // actions/toggleChat.ts
  'Enable Chat': 17,
  'Disable Chat': 18,
  "n8n's Chat section is off. Run this action to turn it on.": 19,
  "n8n's Chat section is on. Run this action to turn it off.": 20,
  'n8n restarts, and the Chat section appears for every user. n8n has deprecated Chat and removes it in n8n 4.': 21,
  'n8n restarts, and the Chat section disappears for every user. Saved chats are kept but not shown.': 22,

  // actions/connectLocalServices.ts
  'Connect Local Services': 23,
  'Let n8n use Strata, llama.cpp, vLLM, Ollama, or SearXNG on this server, with no address or API key to type.': 24,
  Services: 25,
  'Supported services installed on this server. Checking one adds its credential to n8n; unchecking one removes it. A service must be running when you connect it, and a model server needs a model ready.': 26,
  'No supported service is installed. Install Strata, llama.cpp, vLLM, Ollama, or SearXNG first.': 27,
  '${title} has no API address. Check that it is installed and configured.': 28,
  '${title} has not published its API key yet. Start it, run its API Key action if it has one, then run this again.': 29,
  '${title} is not reachable. Start it, wait until it is ready, then run this again.': 30,
  '${title} is not serving a model yet. Set one up in ${title}, then run this again.': 31,
  'Services Connected': 32,
  'n8n applies this when it next starts; if it is running, it restarts now. Then add the node shown for each service to a workflow and select its credential.': 33,
  'Services Disconnected': 34,
  'n8n no longer uses a service on this server.': 35,
  'Web search': 36,
  '${title} (AI model)': 37,
  '${title} (web search)': 38,
  'SearXNG did not accept a JSON search. Add `json` to `search.formats` in SearXNG’s `settings.yml`, then try again.': 39,

  // interfaces.ts, main.ts — the interface and its daemon share this name
  Webhooks: 40,
  'Incoming production webhooks. No editor and no sign-in page.': 41,
  'The Webhooks listener is running': 42,
  'The Webhooks listener is not refusing requests as it should, so it is not serving webhooks either': 43,

  // webhooksUrl.ts
  'Set Webhooks URL': 44,
  'Choose which Webhooks address n8n puts in the production webhook URLs it shows in the editor, so a copy of one works for the service calling in. The Web UI keeps its own address for the editor, the OAuth redirect and the links in emails. n8n restarts to apply the change.': 45,
  'Webhooks URL': 46,
  'Besides production webhook URLs, n8n builds its form links, the resume and approval links of waiting workflows, MCP server URLs and test URLs from this address. The Webhooks interface answers only production webhooks, so those links stop working. Leave this unset while a workflow relies on any of them.': 47,

  // actions/clearWebhooksUrl.ts
  'Clear Webhooks URL': 48,
  'Stop advertising the webhooks on a Webhooks address and go back to the Web UI address. n8n restarts to apply the change.': 49,
  'n8n is already advertising its webhooks on the Web UI address, so there is nothing to clear.': 50,
  'The webhooks keep answering on every address the server still publishes, so a URL you pasted into an outside service yourself keeps working. Some trigger nodes, such as Telegram Trigger, register their address with the service themselves. When n8n restarts they move to the Web UI address, and they stop receiving events if the service cannot reach it.': 51,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
