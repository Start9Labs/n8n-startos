import {
  credentialName,
  detectInstalled,
  discoverModels,
  KNOWN_BACKENDS,
  type KnownBackend,
  readBackendConnection,
  supportsSearxngJson,
} from '../backends'
import { configJson } from '../fileModels/config.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const nodeNames = {
  openAiApi: 'OpenAI Chat Model',
  ollamaApi: 'Ollama Chat Model',
  searXngApi: 'SearXNG',
}

const connectedInstalledIds = async (installed: readonly KnownBackend[]) => {
  const connected =
    (await configJson.read((c) => c.connectedServices).once()) ?? []
  return installed.map((b) => b.id).filter((id) => connected.includes(id))
}

const inputSpec = InputSpec.of({
  servers: Value.dynamicMultiselect(async ({ effects }) => {
    const installed = await detectInstalled(effects)
    return {
      name: i18n('Services'),
      description: installed.length
        ? i18n(
            'Supported services installed on this server. Checking one adds its credential to n8n; unchecking one removes it. A service must be running when you connect it, and a model server needs a model ready.',
          )
        : i18n(
            'No supported service is installed. Install Strata, llama.cpp, vLLM, Ollama, or SearXNG first.',
          ),
      values: Object.fromEntries(
        installed.map((b) => [
          b.id,
          b.credentialType === 'searXngApi'
            ? i18n('${title} (web search)', { title: b.title })
            : i18n('${title} (AI model)', { title: b.title }),
        ]),
      ),
      // Every default must be one of the values.
      default: await connectedInstalledIds(installed),
    }
  }),
})

export const connectLocalServices = sdk.Action.withInput(
  'connect-local-services',

  {
    name: i18n('Connect Local Services'),
    description: i18n(
      'Let n8n use Strata, llama.cpp, vLLM, Ollama, or SearXNG on this server, with no address or API key to type.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  inputSpec,

  async ({ effects }) => ({
    servers: await connectedInstalledIds(await detectInstalled(effects)),
  }),

  async ({ effects, input }) => {
    const chosen = KNOWN_BACKENDS.filter((b) => input.servers.includes(b.id))
    const results = []
    for (const b of chosen) {
      const title = b.title
      const connection = await readBackendConnection(effects, b, 'once')
      if ('missing' in connection) {
        if (connection.missing === 'address') {
          throw new Error(
            i18n(
              '${title} has no API address. Check that it is installed and configured.',
              { title },
            ),
          )
        }
        throw new Error(
          i18n(
            '${title} has not published its API key yet. Start it, run its API Key action if it has one, then run this again.',
            { title },
          ),
        )
      }
      const { address, key } = connection
      const unreachable = () => {
        throw new Error(
          i18n(
            '${title} is not reachable. Start it, wait until it is ready, then run this again.',
            { title },
          ),
        )
      }
      let value: string
      if (b.credentialType === 'searXngApi') {
        if (!(await supportsSearxngJson(address, key).catch(unreachable))) {
          throw new Error(
            i18n(
              'SearXNG did not accept a JSON search. Add `json` to `search.formats` in SearXNG’s `settings.yml`, then try again.',
            ),
          )
        }
        value = i18n('Web search')
      } else {
        const models = await discoverModels(address, key).catch(unreachable)
        if (!models.length) {
          throw new Error(
            i18n(
              '${title} is not serving a model yet. Set one up in ${title}, then run this again.',
              { title },
            ),
          )
        }
        value = models.join(', ')
      }
      results.push({
        type: 'single' as const,
        name: credentialName(b),
        description: nodeNames[b.credentialType],
        value,
        masked: false,
        copyable: false,
        qr: false,
        launchable: false,
      })
    }

    const connectedServices = chosen.map((b) => b.id)
    const previous = await configJson.read((c) => c.connectedServices).once()
    await configJson.merge(effects, { connectedServices })
    // main restarts n8n only when the selection changes. Saving the same one
    // has to restart it too, since that is what recreates a deleted credential.
    // A stopped n8n stays stopped.
    if (results.length && previous?.join() === connectedServices.join()) {
      await sdk.restart(effects)
    }

    if (!results.length) {
      return {
        version: '1' as const,
        title: i18n('Services Disconnected'),
        message: i18n('n8n no longer uses a service on this server.'),
        result: null,
      }
    }
    return {
      version: '1' as const,
      title: i18n('Services Connected'),
      message: i18n(
        'n8n applies this when it next starts; if it is running, it restarts now. Then add the node shown for each service to a workflow and select its credential.',
      ),
      result: { type: 'group' as const, value: results },
    }
  },
)
