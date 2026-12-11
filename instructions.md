# n8n

n8n is a self-hosted workflow automation tool. Build automations visually, connect hundreds of services, and create AI-powered workflows — all running on your own StartOS server.

## Documentation

- [Building workflows](https://docs.n8n.io/build/) — the upstream guide to workflows, nodes, data, expressions, code and AI.
- [Administering n8n](https://docs.n8n.io/administer/) — users and access, credentials, environments and source control, logging.

The reference pages for n8n's individual integrations (each app, service and trigger node) are not included here. Find them at [docs.n8n.io/integrations](https://docs.n8n.io/integrations/).

## What you get on StartOS

- A self-hosted **Web UI** — the n8n editor, REST API, and webhook endpoints, all on one interface.
- Your workflows, credentials, and execution history live entirely on your server's `main` volume and are included in StartOS backups.
- An embedded SQLite database — no separate database to run or configure.

## Getting set up

1. Open the **Web UI** interface from the **Dashboard** tab.
2. On first launch, n8n asks you to create the **owner account** (email + password). This account is the administrator — keep its credentials safe, as anyone who can sign in can create and run workflows.
3. StartOS posts an **important task** asking you to choose n8n's **primary URL**. Until you do, n8n prefers a public domain (HTTPS first), then your server's `.local` address, then the first offered address. If you will connect outside services to n8n, choose an address they can reach — see **Accessing n8n remotely** below.
4. You're ready to build. Create a workflow, add a trigger node, and connect the services you want to automate.

If you plan to have an outside service call into n8n — a GitHub or Stripe webhook, for example — see **Accessing n8n remotely** below before you copy any webhook URL out of the editor.

## Using n8n

### Connecting services

Most integrations work by adding a **credential** (an API key or token) to a node:

1. In a workflow, add the node for the service you want (e.g. a **Telegram Trigger**, an **HTTP Request**, or an AI node).
2. Open the node's **Credentials** field and create a new credential.
3. Paste the API key or token from that service and save.

Some services — Google, Slack, Microsoft — use **OAuth** instead of a key. There, n8n shows you an **OAuth Redirect URL** to register in that provider's console. It is built from your primary URL, so set that to an address the provider can reach _before_ you copy it — see **Accessing n8n remotely**.

Credentials are encrypted at rest using a key stored on your server's volume — they never leave your StartOS.

### AI workflows

n8n includes AI nodes (AI Agent, model nodes, and a generic HTTP Request node). Point them at a hosted provider with an API key, or at a model you run yourself: see below if it runs on this server.

#### Using a local model on this server

If you run **Strata**, **llama.cpp**, **vLLM**, or **Ollama** on this server, n8n can use it with no address or API key to type.

1. Make sure the model server is running and has a model ready.
2. In n8n's **Actions**, run **Connect Local Services** and check the servers you want. n8n restarts.
3. Create a workflow, add a **Chat Trigger**, then an **AI Agent** node after it.
4. Click the **+** under the AI Agent's **Chat Model** and add an **OpenAI Chat Model** (for Strata, llama.cpp, or vLLM) or an **Ollama Chat Model** (for Ollama). Don't use the node called just **OpenAI**: it lacks the switch in step 6.
5. Select the credential named after your server, such as **Strata (StartOS)**, then choose a model from the list.
6. For llama.cpp, turn off **Use Responses API**, just below the model. Do the same for another server if the node reports an error.

n8n's separate **Agents** page can use Strata, but not every server: chatting with llama.cpp there fails with "Type validation failed", and Ollama credentials are not offered. Use a workflow for those.

n8n keeps these credentials up to date itself, so any change you make to them is undone at the next start. To remove one, run the action again and uncheck its server. If a selected service loses its bridge address, n8n removes its credential and creates it again when the service is available. If you shared a removed credential with another project, share it again after it returns.

#### Searching the web

If you run **SearXNG** on this server, an AI Agent can search the web with it.

1. With SearXNG running and JSON enabled in its search formats, run **Connect Local Services** and check **SearXNG**, leaving the servers you already use checked. n8n restarts.
2. In your workflow, click the **+** under the AI Agent's **Tool** and add **SearXNG**.
3. Select the **SearXNG (StartOS)** credential.

## Adding more users

User accounts are created and managed **inside n8n**, not through StartOS. As the owner, open **Settings → Users** and invite people. With **Configure SMTP** set up, invitations are emailed; without it, n8n gives you an invite link to share manually.

## Actions

Five StartOS actions are available under the service's **Actions** tab:

- **Set Primary URL** — tells n8n which of its addresses to put in the webhook and "production" URLs it shows in the editor, in the OAuth Redirect URL it asks you to register with providers like Google or Slack, and in the links of the emails it sends. It also decides which address **Open UI** opens when your connection can reach it. Until you choose, n8n uses the preferred address described under **Getting set up**; if the address you chose stops being available, n8n falls back to that preferred address until it returns, and a task asks you to choose again. **Reload your n8n browser tab after running it**, or it will keep showing the old URLs.
- **Connect Local Services** — lets n8n use a model server, or SearXNG web search, running on this server. See **Using a local model on this server** and **Searching the web** above.
- **Configure SMTP** — give n8n an email server (your StartOS system SMTP or a custom one). It enables the login screen's **"Forgot password"** reset and lets n8n email the user invitations above. Set it up if you want self-service password resets.
- **Reset Owner Password** — locked out of the owner account with no email set up? Run this, and confirm, to get a freshly generated owner password (shown once — copy it, then sign in and change it in **Settings** if you like). It changes **only** the owner's password; every other user, workflow, and credential is left exactly as it was, and n8n keeps running.
- **Enable Chat / Disable Chat** — shows or hides n8n's **Chat** section for every user. It is off on a new install and on after an update from n8n 2. Your chats are kept either way. n8n restarts when you run it. n8n has deprecated Chat and will remove it in n8n 4.

## Accessing n8n remotely

By default the Web UI is reachable on your **local network** — via the server's `.local` hostname or its LAN IP. StartOS does not put the service on Tor automatically. To reach n8n from outside your LAN, add an address to its **Web UI** interface from the service's **Interfaces** screen:

- a **Tor** `.onion` address (requires the Tor service on your StartOS), or
- a **custom domain** you control.

**After adding one, run the Set Primary URL action and choose it.** n8n copies its primary URL into every webhook URL it shows you, so if it is still set to a `.local` address, the URL you copy out of the editor will not work for a service calling in from the internet.

Worth knowing:

- **Reload your n8n tab after changing the primary URL.** n8n reads its own address once when the page loads, so a tab you already had open keeps displaying the old webhook URLs — even on a brand-new workflow. The URLs it is actually serving changed straight away; only the open page is out of date. A browser refresh is enough.
- **The address you choose still has to be reachable by whoever calls it.** Choosing a `.local` address as primary does not expose it to the internet — that is what adding a Tor address or a custom domain does.
- **Your existing workflows keep working.** Changing the primary URL only changes the address n8n _displays_ — every webhook still answers at every address your server publishes, including the one it used before. Active workflows are not deactivated or re-registered.
- **But a URL you already gave to an outside service will not update itself.** A URL you pasted into GitHub or Stripe is stored on their side. After changing the primary URL, copy the new one from the editor and update it there.

## Uninstalling

Uninstalling n8n permanently deletes all of your workflows, saved credentials, and execution history. Export anything you want to keep before continuing.

## Limitations

- **Forgot the owner password?** Two non-destructive fixes: set up **Configure SMTP** and use the login screen's "Forgot password" link, or just run the **Reset Owner Password** action to get a new one. Either way, nothing else is touched.
