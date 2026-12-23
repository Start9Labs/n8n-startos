import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.7.5:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.7.5.

**Features**

- n8n Agents can use Ollama models
- Guardrails can check a model's input, its output, or both
- Workflow settings are grouped into sections

**Fixes**

- A webhook gets an answer when its workflow fails before it starts
- Form uploads that are too large show an error in the form
- Scheduled workflows start their next due run as soon as the previous one ends
- Fixes webhook registration for the Formstack Trigger
- Execution data is shown when a sub-workflow uses a credential from a team project

Full release notes: [3.7.5](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.5) · [3.7.4](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.4)`,
    es_ES: `n8n actualizado a 3.7.5.

**Novedades**

- Los agentes de n8n pueden usar modelos de Ollama
- Las barreras de seguridad pueden revisar la entrada de un modelo, su salida o ambas
- La configuración del flujo de trabajo se agrupa en secciones

**Correcciones**

- Un webhook recibe respuesta cuando su flujo de trabajo falla antes de empezar
- Las subidas de formularios demasiado grandes muestran un error en el formulario
- Los flujos de trabajo programados inician su siguiente ejecución pendiente en cuanto termina la anterior
- Corrige el registro de webhooks de Formstack Trigger
- Los datos de ejecución se muestran cuando un subflujo usa una credencial de un proyecto de equipo

Notas de la versión completas: [3.7.5](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.5) · [3.7.4](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.4)`,
    de_DE: `n8n auf 3.7.5 aktualisiert.

**Neuerungen**

- n8n-Agenten können Ollama-Modelle verwenden
- Guardrails können die Eingabe eines Modells, seine Ausgabe oder beides prüfen
- Die Workflow-Einstellungen sind in Abschnitte gegliedert

**Fehlerbehebungen**

- Ein Webhook erhält eine Antwort, wenn sein Workflow vor dem Start fehlschlägt
- Zu große Formular-Uploads zeigen einen Fehler im Formular an
- Geplante Workflows starten ihren nächsten fälligen Lauf, sobald der vorherige endet
- Behebt die Webhook-Registrierung von Formstack Trigger
- Ausführungsdaten werden angezeigt, wenn ein Sub-Workflow Zugangsdaten aus einem Teamprojekt verwendet

Vollständige Versionshinweise: [3.7.5](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.5) · [3.7.4](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.4)`,
    pl_PL: `Zaktualizowano n8n do wersji 3.7.5.

**Nowości**

- Agenci n8n mogą korzystać z modeli Ollama
- Zabezpieczenia (guardrails) mogą sprawdzać wejście modelu, jego wyjście lub oba
- Ustawienia przepływu pracy są pogrupowane w sekcje

**Poprawki**

- Webhook otrzymuje odpowiedź, gdy jego przepływ pracy zawiedzie przed startem
- Zbyt duże pliki przesyłane w formularzu pokazują błąd w formularzu
- Zaplanowane przepływy pracy uruchamiają kolejne zaległe wykonanie zaraz po zakończeniu poprzedniego
- Naprawia rejestrację webhooków w Formstack Trigger
- Dane wykonania są widoczne, gdy podprzepływ używa poświadczeń z projektu zespołowego

Pełne informacje o wydaniu: [3.7.5](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.5) · [3.7.4](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.4)`,
    fr_FR: `n8n mis à jour vers 3.7.5.

**Nouveautés**

- Les agents n8n peuvent utiliser des modèles Ollama
- Les garde-fous peuvent vérifier l'entrée d'un modèle, sa sortie ou les deux
- Les paramètres du flux de travail sont regroupés en sections

**Corrections**

- Un webhook reçoit une réponse lorsque son flux de travail échoue avant de démarrer
- Les envois de formulaire trop volumineux affichent une erreur dans le formulaire
- Les flux de travail planifiés lancent leur prochaine exécution due dès la fin de la précédente
- Corrige l'enregistrement des webhooks de Formstack Trigger
- Les données d'exécution s'affichent lorsqu'un sous-workflow utilise un identifiant d'un projet d'équipe

Notes de version complètes: [3.7.5](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.5) · [3.7.4](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.4)`,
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
