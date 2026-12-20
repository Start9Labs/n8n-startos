import * as fs from 'node:fs/promises'
import { FileHelper, T, z } from '@start9labs/start-sdk'
import { sdk } from './sdk'

// The username SearXNG's `dependentUsername` gives dependent services.
const searxngUsername = 'dependent'

type ReadMode = 'const' | 'once'

/** A service the Connect Local Services action can give n8n. */
export type KnownBackend = {
  /** StartOS package id */
  id: string
  title: string
  icon: string
  /**
   * The dependency's host id and the internal port of the binding we dial, as
   * its `startos/utils.ts` (SearXNG: `interfaces.ts`) has them. Not imported:
   * the build typechecks every sibling package, and one on another start-sdk
   * major fails it.
   */
  hostId: string
  internalPort: number
  /** Lowest version whose bridge address and key work the way we use them. */
  versionRange: string
  /** The health check that says it can be used. */
  healthCheck: string
  /**
   * `public`: requires the API key it publishes at
   * `<id>:public/credentials.json`. `if-published`: requires a key on releases
   * that declare the volume. `none`: takes no key.
   */
  keySource: 'public' | 'if-published' | 'none'
  /**
   * Id of the n8n credential this package owns. Workflows refer to credentials
   * by id, so changing one breaks every workflow that uses it.
   */
  credentialId: string
  credentialType: 'openAiApi' | 'ollamaApi' | 'searXngApi'
}

export const KNOWN_BACKENDS: readonly KnownBackend[] = [
  {
    id: 'strata',
    title: 'Strata',
    icon: 'https://raw.githubusercontent.com/Start9-Community/strata-startos/master/icon.svg',
    hostId: 'api',
    internalPort: 8080,
    versionRange: '>=0.2.13:0',
    healthCheck: 'primary',
    keySource: 'public',
    credentialId: 'startosStrata',
    credentialType: 'openAiApi',
  },
  {
    id: 'llama-cpp',
    title: 'llama.cpp',
    icon: 'https://raw.githubusercontent.com/Start9Labs/llama-cpp-startos/master/icon.png',
    hostId: 'api-key',
    internalPort: 8080,
    // First release with the Bearer-gated API host and a published key.
    versionRange: '>=11960:1',
    healthCheck: 'primary',
    keySource: 'public',
    credentialId: 'startosLlamaCpp',
    credentialType: 'openAiApi',
  },
  {
    id: 'vllm',
    title: 'vLLM',
    icon: 'https://raw.githubusercontent.com/Start9Labs/vllm-startos/master/icon.svg',
    hostId: 'api-multi',
    internalPort: 8000,
    versionRange: '>=0.23.1-rc.0:2',
    healthCheck: 'primary',
    keySource: 'public',
    credentialId: 'startosVllm',
    credentialType: 'openAiApi',
  },
  {
    id: 'ollama',
    title: 'Ollama',
    icon: 'https://raw.githubusercontent.com/Start9Labs/ollama-startos/master/icon.svg',
    hostId: 'api-multi',
    internalPort: 11434,
    versionRange: '>=0.31.2:2',
    healthCheck: 'primary',
    keySource: 'none',
    credentialId: 'startosOllama',
    credentialType: 'ollamaApi',
  },
  {
    id: 'searxng',
    title: 'SearXNG',
    icon: 'https://raw.githubusercontent.com/Start9Labs/searxng-startos/master/icon.svg',
    hostId: 'main',
    internalPort: 80,
    // First release serving the JSON results n8n reads.
    versionRange: '>=2026.5.2:1',
    healthCheck: 'searxng',
    keySource: 'if-published',
    credentialId: 'startosSearxng',
    credentialType: 'searXngApi',
  },
]

export const credentialName = (b: KnownBackend) => `${b.title} (StartOS)`

/** The installed known backends, in registry order. */
export async function detectInstalled(
  effects: T.Effects,
): Promise<KnownBackend[]> {
  const installed = new Set(await effects.getInstalledPackages())
  return KNOWN_BACKENDS.filter((b) => installed.has(b.id))
}

const bridgeAddress = (
  effects: T.Effects,
  b: KnownBackend,
  mode: ReadMode,
): Promise<string | null> =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId: b.id,
      hostId: b.hostId,
      internalPort: b.internalPort,
      ssl: false,
    })
    [mode]()

// The bridge address each backend's `public` volume was mounted for. Mounting
// again would pull the file out from under main's watcher, but a reinstall
// replaces the volume, so it has to be mounted again then.
const mountedFor = new Map<string, string>()

export const forgetMount = (b: KnownBackend) => mountedFor.delete(b.id)

async function readPublicApiKey(
  effects: T.Effects,
  b: KnownBackend,
  address: string,
  mode: ReadMode,
): Promise<string | null> {
  try {
    const location = sdk.volumes.startos.subpath(`${b.id}-public`)
    if (mountedFor.get(b.id) !== address) {
      await fs.mkdir(location, { recursive: true })
      await sdk.mount(effects, {
        location,
        target: {
          packageId: b.id,
          volumeId: 'public',
          subpath: null,
          readonly: true,
          idmap: [],
        },
      })
      mountedFor.set(b.id, address)
    }
    const read = FileHelper.json(
      `${location}/credentials.json`,
      z.looseObject({ apiKey: z.string().catch('') }),
    ).read((c) => c.apiKey)
    return (
      (await (mode === 'const' ? read.const(effects) : read.once())) || null
    )
  } catch {
    return null
  }
}

type BackendConnection =
  | { address: string; key: string | null }
  | { missing: 'address' }
  | { missing: 'key'; address: string }

/** The backend's current bridge address and any required dependent key. */
export async function readBackendConnection(
  effects: T.Effects,
  b: KnownBackend,
  mode: ReadMode,
): Promise<BackendConnection> {
  const address = await bridgeAddress(effects, b, mode)
  if (!address) {
    forgetMount(b)
    return { missing: 'address' }
  }
  if (b.keySource === 'none') return { address, key: null }

  const publishes = await sdk
    .getServiceManifest(
      effects,
      b.id,
      (m) => m?.volumes.includes('public') ?? false,
    )
    [mode]()
  if (!publishes) {
    forgetMount(b)
    return b.keySource === 'if-published'
      ? { address, key: null }
      : { missing: 'key', address }
  }

  const key = await readPublicApiKey(effects, b, address, mode)
  return key ? { address, key } : { missing: 'key', address }
}

/** The ids of the models a backend serves right now. */
export async function discoverModels(
  address: string,
  key: string | null,
): Promise<string[]> {
  const res = await fetch(`http://${address}/v1/models`, {
    headers: key ? { Authorization: `Bearer ${key}` } : {},
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const body = (await res.json()) as { data?: unknown }
  const rows = Array.isArray(body.data) ? body.data : []
  // Strata lists each alias as a copy of its model.
  return rows
    .filter((r) => typeof r?.id === 'string' && !r.alias_of)
    .map((r) => r.id)
}

/**
 * The URL n8n searches SearXNG at. A password on SearXNG gates the bridge too,
 * and n8n's credential has no field for a login, so the URL carries the one
 * SearXNG publishes for dependents. Without a password it is ignored.
 */
export const searxngUrl = (address: string, key: string | null) =>
  `http://${key ? `${searxngUsername}:${encodeURIComponent(key)}@` : ''}${address}`

/** Whether SearXNG accepts JSON search requests. */
export async function supportsSearxngJson(address: string, key: string | null) {
  const login = Buffer.from(`${searxngUsername}:${key}`).toString('base64')
  const res = await fetch(`http://${address}/search?format=json`, {
    method: 'POST',
    headers: key ? { Authorization: `Basic ${login}` } : {},
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
  })
  if (res.status === 403) return false
  // An empty query checks the format without contacting search engines.
  if (res.status !== 400) throw new Error(`HTTP ${res.status}`)
  const body = (await res.json()) as { error?: unknown } | null
  return typeof body?.error === 'string'
}
