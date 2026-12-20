import { type Dependencies, T } from '@start9labs/start-sdk'
import { KNOWN_BACKENDS, type KnownBackend } from './backends'
import { configJson } from './fileModels/config.json'
import { sdk } from './sdk'

const modelServer = (title: string): T.LocaleString => ({
  en_US: `Optional: local models through ${title}. Connect it with the Connect Local Services action.`,
  es_ES: `Opcional: modelos locales a través de ${title}. Conéctalo con la acción Conectar servicios locales.`,
  de_DE: `Optional: lokale Modelle über ${title}. Verbinden Sie es mit der Aktion „Lokale Dienste verbinden“.`,
  pl_PL: `Opcjonalnie: lokalne modele przez ${title}. Połącz akcją Połącz usługi lokalne.`,
  fr_FR: `Optionnel : des modèles locaux via ${title}. Connectez-le avec l’action Connecter des services locaux.`,
})

const webSearch: T.LocaleString = {
  en_US:
    'Optional: web search. Connect it with the Connect Local Services action.',
  es_ES:
    'Opcional: búsqueda web. Conéctalo con la acción Conectar servicios locales.',
  de_DE:
    'Optional: Websuche. Verbinden Sie es mit der Aktion „Lokale Dienste verbinden“.',
  pl_PL:
    'Opcjonalnie: wyszukiwanie w sieci. Połącz akcją Połącz usługi lokalne.',
  fr_FR:
    'Optionnel : recherche web. Connectez-le avec l’action Connecter des services locaux.',
}

// Each service is a dependency only while Connect Local Services has it
// connected.
const backend = (b: KnownBackend) =>
  sdk.Dependency.optional(b.id, {
    description:
      b.credentialType === 'searXngApi' ? webSearch : modelServer(b.title),
    metadata: { title: b.title, icon: b.icon },
    versionRange: b.versionRange,
    kind: 'running',
    healthChecks: [b.healthCheck],
    enabled: async ({ effects }) =>
      !!(await configJson
        .read((c) => c.connectedServices.includes(b.id))
        .const(effects)),
  })

export const dependencies = KNOWN_BACKENDS.reduce(
  (dependencies, b) => dependencies.addDependency(backend(b)),
  sdk.Dependencies.of() as Dependencies<string>,
)
