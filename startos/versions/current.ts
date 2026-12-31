import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.7.9:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.7.9.

- When you ask n8n's AI Assistant to test an agent, the test can now run with the agent's real tools and credentials, so it can send real emails or messages and change real data.
- Typing with an input method editor (for example Japanese or Chinese) no longer removes expressions from the field.
- When you list executions with their data through n8n's API, executions whose stored data is missing no longer end the list early.

Full release notes: [3.7.7](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.7) · [3.7.8](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.8) · [3.7.9](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.9)`,
    es_ES: `n8n actualizado a 3.7.9.

- Cuando pide al asistente de IA de n8n que pruebe un agente, la prueba puede ejecutarse ahora con las herramientas y credenciales reales del agente, por lo que puede enviar correos o mensajes reales y modificar datos reales.
- Escribir con un editor de método de entrada (por ejemplo, en japonés o chino) ya no elimina las expresiones del campo.
- Al listar ejecuciones con sus datos mediante la API de n8n, las ejecuciones cuyos datos almacenados faltan ya no interrumpen la lista antes de tiempo.

Notas de la versión completas: [3.7.7](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.7) · [3.7.8](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.8) · [3.7.9](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.9)`,
    de_DE: `n8n auf 3.7.9 aktualisiert.

- Wenn Sie den KI-Assistenten von n8n einen Agenten testen lassen, kann der Test jetzt mit den echten Tools und Zugangsdaten des Agenten laufen. Er kann also echte E-Mails oder Nachrichten senden und echte Daten ändern.
- Die Eingabe mit einem Eingabemethoden-Editor (zum Beispiel Japanisch oder Chinesisch) entfernt keine Ausdrücke mehr aus dem Feld.
- Beim Auflisten von Ausführungen mit ihren Daten über die API von n8n beenden Ausführungen, deren gespeicherte Daten fehlen, die Liste nicht mehr vorzeitig.

Vollständige Versionshinweise: [3.7.7](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.7) · [3.7.8](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.8) · [3.7.9](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.9)`,
    pl_PL: `Zaktualizowano n8n do wersji 3.7.9.

- Gdy poprosisz asystenta AI w n8n o przetestowanie agenta, test może teraz działać z prawdziwymi narzędziami i danymi uwierzytelniającymi agenta, więc może wysłać prawdziwe e-maile lub wiadomości i zmienić prawdziwe dane.
- Pisanie za pomocą edytora IME (na przykład po japońsku lub chińsku) nie usuwa już wyrażeń z pola.
- Podczas pobierania listy wykonań wraz z danymi przez API n8n wykonania, których zapisanych danych brakuje, nie kończą już listy przedwcześnie.

Pełne informacje o wydaniu: [3.7.7](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.7) · [3.7.8](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.8) · [3.7.9](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.9)`,
    fr_FR: `n8n mis à jour vers 3.7.9.

- Lorsque vous demandez à l'assistant IA de n8n de tester un agent, le test peut désormais s'exécuter avec les outils et identifiants réels de l'agent ; il peut donc envoyer de vrais e-mails ou messages et modifier de vraies données.
- La saisie avec un éditeur de méthode d'entrée (par exemple en japonais ou en chinois) ne supprime plus les expressions du champ.
- Lorsque vous listez les exécutions avec leurs données via l'API de n8n, celles dont les données enregistrées sont manquantes n'interrompent plus la liste prématurément.

Notes de version complètes : [3.7.7](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.7) · [3.7.8](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.8) · [3.7.9](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.9)`,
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
