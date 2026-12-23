# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep `reset-owner-password`'s exactly-one-row guard, and don't add a restart after it.** The guard is what catches an owner-table schema change on an upstream bump; n8n reads the hash per login.
- **Don't treat `N8N_WEBHOOK_URL` as webhook-only.** n8n builds its form, Wait-resume, MCP and test URLs from it too, and the Webhooks interface serves `/webhook/` alone — so choosing a Webhooks URL 404s those. Login, OAuth and password-reset are unaffected: they come from `N8N_EDITOR_BASE_URL`. If you change the allow-list in `assets/webhooks-nginx.conf`, update the `Set Webhooks URL` warning and README limitation 10 in the same commit.
- **Read the primary URL through `primaryUrl.bestUsable`, never `config.json`'s `primaryUrl` directly.** The stored value can name an address that is no longer published; `bestUsable` falls back to the preferred published address without overwriting it.
