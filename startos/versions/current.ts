import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangelogUrl =
  'https://github.com/n8n-io/n8n/blob/n8n%403.5.6/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '3.5.6:1',
  releaseNotes: {
    en_US: `Updated n8n to 3.5.6.

**Features**

- The new **Connect Local Services** action connects n8n to Strata, llama.cpp, vLLM, Ollama or SearXNG on the same server and creates the n8n credentials for you, with no address or API key to type.
- Agents support guardrails and human approval of tool calls.
- Custom MCP servers get a tool editor with AI-generated or fixed inputs. There is a new Custom Model Endpoint node.
- Postgres can list schemas and tables. MySQL table operations let you choose a database.

**Fixes and changes**

- The AI Assistant shows prompt suggestions again in n8n Chat.
- Stopping a waiting workflow also stops its sub-workflows.
- The OpenAI Chat Model node now defaults to \`gpt-6.1-terra\`.
- StartOS reports n8n as ready only once it can serve requests.

[Upstream changelog](${upstreamChangelogUrl})`,
    es_ES: `n8n actualizado a 3.5.6.

**Novedades**

- La nueva acción **Conectar servicios locales** conecta n8n a Strata, llama.cpp, vLLM, Ollama o SearXNG en el mismo servidor y crea las credenciales de n8n por ti, sin escribir ninguna dirección ni clave de API.
- Los agentes incorporan salvaguardas y aprobación humana de las llamadas a herramientas.
- Los servidores MCP personalizados incorporan un editor de herramientas con entradas generadas por IA o valores fijos. También hay un nuevo nodo Custom Model Endpoint.
- Postgres permite enumerar esquemas y tablas. Las operaciones de MySQL sobre tablas permiten elegir la base de datos.

**Correcciones y cambios**

- El asistente de IA vuelve a mostrar sugerencias de prompts en n8n Chat.
- Al detener un flujo de trabajo en espera, también se detienen sus subflujos.
- El nodo OpenAI Chat Model usa ahora \`gpt-6.1-terra\` de forma predeterminada.
- StartOS solo marca n8n como listo cuando puede atender solicitudes.

[Registro de cambios de n8n](${upstreamChangelogUrl})`,
    de_DE: `n8n auf 3.5.6 aktualisiert.

**Neue Funktionen**

- Die neue Aktion **Lokale Dienste verbinden** verbindet n8n mit Strata, llama.cpp, vLLM, Ollama oder SearXNG auf demselben Server und legt die n8n-Zugangsdaten für Sie an, ohne dass Sie eine Adresse oder einen API-Schlüssel eingeben müssen.
- Agenten unterstützen Schutzregeln und die manuelle Freigabe von Tool-Aufrufen.
- Eigene MCP-Server erhalten einen Tool-Editor mit KI-generierten oder festen Eingaben. Der Knoten Custom Model Endpoint ist neu.
- Postgres kann Schemas und Tabellen auflisten. Bei MySQL-Tabellenoperationen lässt sich die Datenbank auswählen.

**Korrekturen und Änderungen**

- Der KI-Assistent zeigt in n8n Chat wieder Prompt-Vorschläge an.
- Beim Stoppen eines wartenden Workflows werden auch seine Unter-Workflows gestoppt.
- Der Knoten OpenAI Chat Model verwendet jetzt standardmäßig \`gpt-6.1-terra\`.
- StartOS meldet n8n erst als bereit, wenn der Dienst Anfragen annehmen kann.

[Änderungsprotokoll von n8n](${upstreamChangelogUrl})`,
    pl_PL: `Zaktualizowano n8n do wersji 3.5.6.

**Nowe funkcje**

- Nowa akcja **Połącz usługi lokalne** łączy n8n ze Strata, llama.cpp, vLLM, Ollama lub SearXNG na tym samym serwerze i tworzy poświadczenia n8n bez wpisywania adresu ani klucza API.
- Agenci obsługują zabezpieczenia i ręczne zatwierdzanie wywołań narzędzi.
- Własne serwery MCP zyskały edytor narzędzi z danymi wejściowymi generowanymi przez AI lub ze stałymi wartościami. Dodano węzeł Custom Model Endpoint.
- Postgres może wyświetlać schematy i tabele. Operacje na tabelach MySQL pozwalają wybrać bazę danych.

**Poprawki i zmiany**

- Asystent AI ponownie wyświetla sugestie promptów w n8n Chat.
- Zatrzymanie oczekującego przepływu pracy zatrzymuje też jego podprzepływy.
- Węzeł OpenAI Chat Model domyślnie używa teraz \`gpt-6.1-terra\`.
- StartOS zgłasza gotowość n8n dopiero, gdy usługa może obsługiwać żądania.

[Lista zmian w n8n](${upstreamChangelogUrl})`,
    fr_FR: `n8n mis à jour vers 3.5.6.

**Nouveautés**

- La nouvelle action **Connecter des services locaux** connecte n8n à Strata, llama.cpp, vLLM, Ollama ou SearXNG sur le même serveur et crée les identifiants n8n pour vous, sans adresse ni clé API à saisir.
- Les agents prennent en charge les garde-fous et l’approbation humaine des appels d’outils.
- Les serveurs MCP personnalisés disposent d’un éditeur d’outils avec des entrées générées par l’IA ou des valeurs fixes. Le nœud Custom Model Endpoint fait son apparition.
- Postgres peut lister les schémas et les tables. Les opérations sur les tables MySQL permettent de choisir la base de données.

**Correctifs et changements**

- L’assistant IA affiche de nouveau des suggestions de prompts dans n8n Chat.
- Arrêter un workflow en attente arrête aussi ses sous-workflows.
- Le nœud OpenAI Chat Model utilise désormais \`gpt-6.1-terra\` par défaut.
- StartOS indique que n8n est prêt uniquement lorsqu’il peut traiter des requêtes.

[Historique des changements de n8n](${upstreamChangelogUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
