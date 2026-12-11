import { T } from '@start9labs/start-sdk'
import {
  credentialName,
  forgetMount,
  KNOWN_BACKENDS,
  KnownBackend,
  readBackendConnection,
  searxngUrl,
} from './backends'

const credentialData = (
  b: KnownBackend,
  address: string,
  key: string | null,
) => {
  switch (b.credentialType) {
    case 'ollamaApi':
      return { baseUrl: `http://${address}`, apiKey: '' }
    case 'searXngApi':
      return { apiUrl: searxngUrl(address, key) }
    case 'openAiApi':
      return {
        apiKey: key ?? '',
        organizationId: '',
        url: `http://${address}/v1`,
        header: false,
      }
  }
}

/** Reconciles managed credentials without changing the saved service selection. */
export async function planCredentialSync(
  effects: T.Effects,
  connected: readonly string[],
) {
  const remove: { id: string; type: string }[] = []
  const upsert: {
    id: string
    name: string
    type: string
    data: object
    existingOnly: boolean
  }[] = []
  for (const b of KNOWN_BACKENDS) {
    const selected = connected.includes(b.id)
    if (!selected) forgetMount(b)
    const connection = selected
      ? await readBackendConnection(effects, b, 'const')
      : null
    const row = { id: b.credentialId, type: b.credentialType }
    if (!connection || !('address' in connection)) {
      // A released bridge port can belong to another service.
      remove.push(row)
      continue
    }
    const missingKey = 'missing' in connection
    upsert.push({
      ...row,
      name: credentialName(b),
      data: credentialData(
        b,
        connection.address,
        missingKey ? null : connection.key,
      ),
      existingOnly: missingKey,
    })
  }
  return JSON.stringify({ remove, upsert })
}

/** Carries the sync plan, keys included, to {@link SYNC_SCRIPT}. */
export const SYNC_ENV = 'STARTOS_CREDENTIAL_SYNC'

// Runs in the n8n container before n8n starts. n8n's own import command does
// the encryption; it has no delete command, so removal goes through SQLite.
// The plan holds API keys: it goes to the import as a file in the container's
// /tmp, which is on no volume. (Not /dev/stdin: Node gives a child a socket,
// which cannot be opened by path.) It never fails, since n8n must start
// whatever happens here; whatever was missed is retried on the next start.
export const SYNC_SCRIPT = `
const fs = require('fs'), os = require('os'), path = require('path')
const { spawnSync } = require('child_process')
const { remove, upsert } = JSON.parse(process.env.${SYNC_ENV})
delete process.env.${SYNC_ENV}

const attempt = (what, fn) => {
  try { return fn() } catch (e) { console.error('Local services: could not ' + what + ': ' + e.message) }
}

const dbFile = process.env.DB_SQLITE_DATABASE
const storedTypes = fs.existsSync(dbFile) ? attempt('reconcile credential rows', () => {
  const { DatabaseSync } = require('node:sqlite')
  const db = new DatabaseSync(dbFile)
  try {
    db.exec('PRAGMA busy_timeout=8000; PRAGMA foreign_keys=ON')
    if (!db.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = 'credentials_entity'").get()) return new Map()
    const del = db.prepare('DELETE FROM credentials_entity WHERE id = ? AND type = ?')
    for (const { id, type } of remove) del.run(id, type)
    const existing = db.prepare('SELECT type FROM credentials_entity WHERE id = ?')
    return new Map(upsert.map(({ id }) => [id, existing.get(id)?.type]))
  } finally { db.close() }
}) : new Map()

// The n8n importer overwrites by id alone.
const imports = storedTypes ? upsert.flatMap(({ existingOnly, ...credential }) => {
  const type = storedTypes.get(credential.id)
  if (type === undefined) return existingOnly ? [] : [credential]
  if (type === credential.type) return [credential]
  console.warn('Local services: credential id ' + credential.id + ' is in use by a different credential type')
  return []
}) : []

if (imports.length) attempt('import credentials', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sync-'))
  try {
    const file = path.join(dir, 'credentials.json')
    fs.writeFileSync(file, JSON.stringify(imports), { mode: 0o600 })
    const res = spawnSync('n8n', ['import:credentials', '--input=' + file], {
      stdio: ['ignore', 'inherit', 'inherit'],
      timeout: 600000,
      killSignal: 'SIGKILL',
    })
    if (res.error) throw res.error
    if (res.status !== 0) throw new Error('n8n import:credentials exited with ' + (res.status ?? res.signal))
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})
`
