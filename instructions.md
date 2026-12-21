# n8n

n8n is a self-hosted workflow automation tool. Build automations visually, connect hundreds of services, and create AI-powered workflows — all running on your own StartOS server.

## Documentation

- [Building workflows](https://docs.n8n.io/build/) — the upstream guide to workflows, nodes, data, expressions, code and AI.
- [Administering n8n](https://docs.n8n.io/administer/) — users and access, credentials, environments and source control, logging.

The reference pages for n8n's individual integrations (each app, service and trigger node) are not included here. Find them at [docs.n8n.io/integrations](https://docs.n8n.io/integrations/).

## What you get on StartOS

- A self-hosted **Web UI** — the n8n editor, REST API, and webhook endpoints, all on one interface. Keep it private.
- A separate **Webhooks** interface that serves production webhooks only — no editor, no sign-in page, no REST API. Give it a public domain so outside services can reach your workflows without exposing the editor.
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

Seven StartOS actions are available under the service's **Actions** tab:

- **Set Primary URL** — tells n8n which Web UI address to use for the OAuth Redirect URL it asks you to register with providers, the links in the emails it sends, and — until you choose a Webhooks URL — the webhook URLs it shows in the editor. It also decides which address **Open UI** opens when your connection can reach it. Until you choose, n8n uses the preferred address described under **Getting set up**; if the address you chose stops being available, n8n falls back to that preferred address until it returns, and a task asks you to choose again. **Reload your n8n browser tab after running it**, or it will keep showing the old URLs.
- **Connect Local Services** — lets n8n use a model server, or SearXNG web search, running on this server. See **Using a local model on this server** and **Searching the web** above.
- **Configure SMTP** — give n8n an email server (your StartOS system SMTP or a custom one). It enables the login screen's **"Forgot password"** reset and lets n8n email the user invitations above. Set it up if you want self-service password resets.
- **Reset Owner Password** — locked out of the owner account with no email set up? Run this, and confirm, to get a freshly generated owner password (shown once — copy it, then sign in and change it in **Settings** if you like). It changes **only** the owner's password; every other user, workflow, and credential is left exactly as it was, and n8n keeps running.
- **Enable Chat / Disable Chat** — shows or hides n8n's **Chat** section for every user. It is off on a new install and on after an update from n8n 2. Your chats are kept either way. n8n restarts when you run it. n8n has deprecated Chat and will remove it in n8n 4.
- **Set Webhooks URL** — chooses which **Webhooks** interface address n8n puts in the production webhook URLs it shows in the editor. Use this after you have added a public address to the Webhooks interface. The Web UI keeps its own address for the editor, OAuth and emails. n8n restarts to apply the change. Leave it unset if your workflows use forms, Wait-node resume or approval links, or MCP: n8n moves those links to the Webhooks address too, and the Webhooks interface does not serve them.
- **Clear Webhooks URL** — stops advertising webhooks on a Webhooks address and goes back to the Web UI address. n8n restarts to apply the change. URLs you pasted into an outside service yourself keep working. Trigger nodes that register their own address, such as Telegram Trigger, move to the Web UI address and stop receiving events if the service cannot reach it.

## Accessing n8n remotely

### Keeping the editor private

By default the Web UI is reachable on your **local network** — via the server's `.local` hostname or its LAN IP. StartOS does not put the service on Tor automatically. To reach n8n from outside your LAN, add an address to its **Web UI** interface from the service's **Interfaces** screen:

- a **Tor** `.onion` address (requires the Tor service on your StartOS), or
- a **custom domain** you control.

**After adding one, run the Set Primary URL action and choose it.** n8n copies its primary URL into the OAuth Redirect URL and the links in the emails it sends, so if it is still set to a `.local` address, those links will not work for an outside provider or recipient.

### Publishing webhooks without publishing the editor

If you only need an outside service to call a workflow — a website contact form, a GitHub push, a Stripe event — you can give the **Webhooks** interface a public domain and leave the Web UI private.

1. Go to the service's **Interfaces** tab and find the **Webhooks** interface (it is separate from Web UI).
2. Add a **custom domain** (e.g. `hooks.example.com`) or enable a **public IP** on that interface. Do **not** add it to Web UI.
3. Wait for the address to show as filled (DNS must resolve to your server).
4. Run the **Set Webhooks URL** action and choose that address. n8n restarts.
5. **Reload your n8n browser tab.** The production webhook URLs it now shows will use the Webhooks address.

Worth knowing:

- **A domain exposes every active production webhook**, not only the one you had in mind. Each path is a credential of its own — treat it like a password.
- **Existing webhook URLs keep working.** n8n matches an incoming webhook by path and method, never by host. Adding an interface moves nothing and re-registers nothing.
- **The Webhooks interface serves production webhooks (`/webhook/`) only.** Forms, Wait-node resume and approval links, MCP server triggers, test webhooks and the editor are not available there. Once you choose a Webhooks address, n8n builds the links for forms, resume and approval steps, MCP and tests from it as well, and those links stop working. If any workflow relies on them, leave the Webhooks URL unset.
- **Rate limit:** 10 requests per second per client, burst 20. Requests over the limit get HTTP 429. Bodies larger than 16 MB are refused.
- **A URL you already gave to an outside service will not update itself.** After changing the URL, copy the new one from the editor and update it on the external service's side.

### Testing privately

Test webhook URLs (`/webhook-test/`) use the same base as production URLs. If you have chosen a Webhooks address, test URLs will point at that address too — but the Webhooks interface only serves `/webhook/`, so test URLs will get a 404 there. To test a workflow privately:

- Use the **Web UI** address directly (it serves all routes), or
- Temporarily run **Clear Webhooks URL** so test URLs point back at the Web UI address, then run **Set Webhooks URL** again when done.

### Stopping public access

To stop an outside service from reaching your webhooks:

1. **Remove the public domain** from the Webhooks interface (Interfaces tab). This takes the address away immediately — the webhooks stop being reachable from outside.
2. **Run Clear Webhooks URL** so n8n goes back to advertising webhooks on the Web UI address. It does not remove access (step 1 already did that). Trigger nodes that register their own address, such as Telegram Trigger, move to the Web UI address when n8n restarts.
3. **Update any external services** that held the old URL — they will keep trying the old address until you change it on their side.

Clearing the URL choice alone does not remove access. Removing the address from the interface does.

### General notes

- **Reload your n8n tab after changing any URL.** n8n reads its own address once when the page loads, so a tab you already had open keeps displaying the old webhook URLs. A browser refresh is enough.
- **The address you choose still has to be reachable by whoever calls it.** Choosing a `.local` address as primary does not expose it to the internet.

## Example: website contact form

A common case: a website's contact form posts to n8n, which processes the submission. Here is how to set it up with the editor private.

### 1. Keep Web UI private

Do not add a public domain to the **Web UI** interface. Leave it reachable only on your local network.

### 2. Give Webhooks a public address

1. Go to the service's **Interfaces** tab.
2. On the **Webhooks** interface, add your public domain (e.g. `hooks.example.com`).
3. Wait for it to show as filled.
4. Run **Set Webhooks URL** and choose that address. n8n restarts.

### 3. Activate a workflow

In the n8n editor (reachable on your local network):

1. Create a workflow with a **Webhook** trigger node.
2. Set the HTTP method (e.g. `POST`) and a path (e.g. `contact-form`).
3. Add the nodes you want (e.g. a response node, an email node, etc.).
4. **Activate** the workflow.

The production URL the editor shows will be:

```
https://hooks.example.com/webhook/contact-form
```

### 4. Test it

From any machine that can reach the domain:

```bash
curl -X POST https://hooks.example.com/webhook/contact-form \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello"}'
```

Expected: whatever your workflow's last node returns (e.g. a JSON response, a 200 with an empty body, or a redirect). If the workflow is not activated or the path is wrong, n8n returns a JSON 404. If the path is right but the Webhooks interface is not reachable, you get a connection error.

**To test privately** without publishing: send the request to the Web UI address instead (it serves `/webhook/` too). To use a test URL from the editor, swap its Webhooks address for the Web UI address, as **Testing privately** above describes: the test URL the editor shows names the Webhooks address, which does not serve it.

### 5. Connect your website

In your website's contact form, set the action/endpoint to the production URL above. Make sure the form sends a `POST` with a JSON body matching what your workflow expects.

### 6. To stop public access later

1. Remove the public domain from the Webhooks interface.
2. Run **Clear Webhooks URL**.
3. Update your website to point at a new address (or disable the form).

## Uninstalling

Uninstalling n8n permanently deletes all of your workflows, saved credentials, and execution history. Export anything you want to keep before continuing.

## Limitations

- **Forgot the owner password?** Two non-destructive fixes: set up **Configure SMTP** and use the login screen's "Forgot password" link, or just run the **Reset Owner Password** action to get a new one. Either way, nothing else is touched.
