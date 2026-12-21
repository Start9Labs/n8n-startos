import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.6.8:1',
  releaseNotes: {
    en_US: `**Webhooks on an address of their own**

n8n gains a **Webhooks** interface next to the Web UI. It serves production webhooks and nothing else — no editor, no sign-in page, no REST API — so a public domain can be given to Webhooks while the Web UI stays private.

Worth knowing before you publish one:

- A domain exposes **every** active production webhook, not only the workflow you had in mind. Each path is a credential of its own.
- **Nothing changes until you act.** The interface is unreachable from outside until you add an address, and n8n keeps advertising its webhooks on the Web UI address until you run **Set Webhooks URL**. **Clear Webhooks URL** undoes it.
- **Existing webhook URLs keep working.** n8n matches an incoming webhook by path and method, never by host, so adding an interface moves nothing and re-registers nothing.

The Webhooks listener allows \`/webhook/\` only and answers everything else with an empty 404. It allows each client 10 requests a second with a burst of 20, and refuses a body larger than 16,000,000 bytes.

**Local model servers and web search**

The new **Connect Local Services** action connects n8n to Strata, llama.cpp, vLLM, Ollama or SearXNG on the same server and creates the n8n credentials for you, with no address or API key to type.`,
    es_ES: `**Webhooks en una dirección propia**

n8n estrena una interfaz de **Webhooks** junto a la Interfaz web. Sirve webhooks de producción y nada más — sin editor, sin pantalla de inicio de sesión y sin API REST — así que puedes dar un dominio público a Webhooks y dejar la Interfaz web privada.

Conviene saberlo antes de publicar una:

- Un dominio expone **todos** los webhooks de producción activos, no solo el flujo de trabajo que tenías en mente. Cada ruta es una credencial por su cuenta.
- **No cambia nada hasta que tú actúes.** La interfaz es inaccesible desde fuera hasta que añadas una dirección, y n8n seguirá anunciando sus webhooks en la dirección de la Interfaz web hasta que ejecutes **Establecer URL de Webhooks**. **Borrar URL de Webhooks** lo deshace.
- **Las URL de webhook existentes siguen funcionando.** n8n empareja un webhook entrante por ruta y método, nunca por host, así que añadir una interfaz no mueve ni vuelve a registrar nada.

El listener de Webhooks permite solo \`/webhook/\` y responde todo lo demás con un 404 vacío. Admite 10 peticiones por segundo por cliente con una ráfaga de 20, y rechaza un cuerpo mayor que 16.000.000 de bytes.

**Servidores de modelos locales y búsqueda web**

La nueva acción **Conectar servicios locales** conecta n8n a Strata, llama.cpp, vLLM, Ollama o SearXNG en el mismo servidor y crea las credenciales de n8n por ti, sin escribir ninguna dirección ni clave de API.`,
    de_DE: `**Webhooks auf einer eigenen Adresse**

n8n erhält neben der Web UI eine Schnittstelle **Webhooks**. Sie bedient Produktiv-Webhooks und sonst nichts — keinen Editor, keine Anmeldeseite, keine REST-API — sodass eine öffentliche Domain den Webhooks zugeordnet werden kann, während die Web UI privat bleibt.

Das sollten Sie vor der Veröffentlichung wissen:

- Eine Domain stellt **jeden** aktiven Produktiv-Webhook offen dar, nicht nur den Workflow, den Sie im Sinn hatten. Jeder Pfad ist eine eigene Zugangsangabe.
- **Es ändert sich nichts, bis Sie selbst handeln.** Die Schnittstelle ist von außen nicht erreichbar, bis Sie eine Adresse hinzufügen, und n8n bietet seine Webhooks weiterhin über die Web-UI-Adresse an, bis Sie **Webhooks-URL festlegen** ausführen. **Webhooks-URL löschen** macht die Wahl rückgängig.
- **Bestehende Webhook-URLs funktionieren weiter.** n8n ordnet einen eingehenden Webhook nach Pfad und Methode zu, nie nach Host; das Hinzufügen einer Schnittstelle verschiebt und registriert also nichts neu.

Der Webhooks-Listener lässt nur \`/webhook/\` zu und antwortet auf alles andere mit einem leeren 404. Er gestattet jedem Client 10 Anfragen pro Sekunde mit einem Burst von 20 und weist einen Körper über 16.000.000 Bytes zurück.

**Lokale Modellserver und Websuche**

Die neue Aktion **Lokale Dienste verbinden** verbindet n8n mit Strata, llama.cpp, vLLM, Ollama oder SearXNG auf demselben Server und legt die n8n-Zugangsdaten für Sie an, ohne dass Sie eine Adresse oder einen API-Schlüssel eingeben müssen.`,
    pl_PL: `**Webhoki na własnym adresie**

n8n zyskuje interfejs **Webhooks** obok Interfejsu webowego. Obsługuje produkcyjne webhoki i nic więcej — bez edytora, bez ekranu logowania i bez API REST — więc publicznej domenie można przypisać Webhooks, a Interfejs web pozostanie prywatny.

Warto to wiedzieć, zanim opublikujesz taki adres:

- Domena eksponuje **wszystkie** aktywne produkcyjne webhoki, nie tylko przepływ pracy, o którym myślałeś. Każdy adres to osobne poświadczenie.
- **Nic nie zmienia się, dopóki sam tego nie zrobisz.** Interfejs jest niedostępny z zewnątrz, dopóki nie dodasz adresu, a n8n będzie nadal ogłaszać swoje webhoki na adresie Interfejsu webowego, dopóki nie uruchomisz **Ustaw adres URL Webhooks**. **Wyczyść adres URL Webhooks** cofa ten wybór.
- **Istniejące adresy URL webhooków nadal działają.** n8n dopasowuje przychodzący webhook według ścieżki i metody, nigdy według hosta, więc dodanie interfejsu niczego nie przenosi i nie rejestruje ponownie.

Nasłuch Webhooks zezwala tylko na \`/webhook/\` i odpowiada na wszystko inne pustym 404. Przyjmuje 10 żądań na sekundę na klienta, dopuszczając krótką serię 20, i odrzuca żądanie o body większym niż 16 000 000 bajtów.

**Lokalne serwery modeli i wyszukiwanie w sieci**

Nowa akcja **Połącz usługi lokalne** łączy n8n ze Strata, llama.cpp, vLLM, Ollama lub SearXNG na tym samym serwerze i tworzy poświadczenia n8n bez wpisywania adresu ani klucza API.`,
    fr_FR: `**Des webhooks sur une adresse qui leur est propre**

n8n gagne une interface **Webhooks** à côté de l'Interface web. Elle sert les webhooks de production et rien d'autre — ni éditeur, ni page de connexion, ni API REST — vous pouvez donc donner un domaine public aux Webhooks tout en gardant l'Interface web privée.

À savoir avant d'en publier un :

- Un domaine expose **tous** les webhooks de production actifs, pas seulement le flux de travail que vous aviez en tête. Chaque chemin est un identifiant à part entière.
- **Rien ne change tant que vous n'agissez pas.** L'interface est inaccessible de l'extérieur tant que vous n'avez pas ajouté d'adresse, et n8n continue d'annoncer ses webhooks sur l'adresse de l'Interface web tant que vous n'avez pas exécuté **Définir l'URL Webhooks**. **Effacer l'URL Webhooks** annule ce choix.
- **Les URL de webhook existantes continuent de fonctionner.** n8n associe un webhook entrant par chemin et méthode, jamais par hôte ; ajouter une interface ne déplace et ne réenregistre rien.

L'écouteur Webhooks n'autorise que \`/webhook/\` et répond à tout le reste par un 404 vide. Il autorise 10 requêtes par seconde et par client avec une rafale de 20, et refuse un corps dépassant 16 000 000 d'octets.

**Serveurs de modèles locaux et recherche web**

La nouvelle action **Connecter des services locaux** connecte n8n à Strata, llama.cpp, vLLM, Ollama ou SearXNG sur le même serveur et crée les identifiants n8n pour vous, sans adresse ni clé API à saisir.`,
  },
  migrations: {
    // No data conversion: `webhooksUrl` is optional in the config model and
    // picks up its default on the next merge, so a config written by 3.6.8:0
    // loads as it stands and advertises the webhooks on the Web UI address
    // until the owner chooses otherwise.
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
