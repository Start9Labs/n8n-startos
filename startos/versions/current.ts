import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.6:2',
  releaseNotes: {
    en_US: `The new **Connect Local Services** action connects n8n to Strata, llama.cpp, vLLM, Ollama or SearXNG on the same server and creates the n8n credentials for you, with no address or API key to type.`,
    es_ES: `La nueva acción **Conectar servicios locales** conecta n8n a Strata, llama.cpp, vLLM, Ollama o SearXNG en el mismo servidor y crea las credenciales de n8n por ti, sin escribir ninguna dirección ni clave de API.`,
    de_DE: `Die neue Aktion **Lokale Dienste verbinden** verbindet n8n mit Strata, llama.cpp, vLLM, Ollama oder SearXNG auf demselben Server und legt die n8n-Zugangsdaten für Sie an, ohne dass Sie eine Adresse oder einen API-Schlüssel eingeben müssen.`,
    pl_PL: `Nowa akcja **Połącz usługi lokalne** łączy n8n ze Strata, llama.cpp, vLLM, Ollama lub SearXNG na tym samym serwerze i tworzy poświadczenia n8n bez wpisywania adresu ani klucza API.`,
    fr_FR: `La nouvelle action **Connecter des services locaux** connecte n8n à Strata, llama.cpp, vLLM, Ollama ou SearXNG sur le même serveur et crée les identifiants n8n pour vous, sans adresse ni clé API à saisir.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
