import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.7.6:0',
  releaseNotes: {
    en_US: `Updated n8n to 3.7.6.

- If n8n takes team project roles from your single sign-on provider, a user whose sign-in carries no project roles now loses access to all team projects. Before you update, check that the project roles claim name in n8n's SSO settings is correct.
- Opening a promotion branch written by n8n 3.8.0 or later shows an error that names the version it needs.

[Full release notes](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.6)`,
    es_ES: `n8n actualizado a 3.7.6.

- Si n8n toma los roles de los proyectos de equipo de su proveedor de inicio de sesión único, un usuario cuyo inicio de sesión no incluya roles de proyecto pierde ahora el acceso a todos los proyectos de equipo. Antes de actualizar, compruebe que el nombre del claim de roles de proyecto en los ajustes de SSO de n8n es correcto.
- Al abrir una rama de promoción escrita por n8n 3.8.0 o posterior, se muestra un error que indica la versión necesaria.

[Notas de la versión completas](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.6)`,
    de_DE: `n8n auf 3.7.6 aktualisiert.

- Wenn n8n die Rollen für Teamprojekte von Ihrem Single-Sign-On-Anbieter übernimmt, verliert ein Benutzer, dessen Anmeldung keine Projektrollen enthält, jetzt den Zugriff auf alle Teamprojekte. Prüfen Sie vor dem Update, ob der Name des Claims für Projektrollen in den SSO-Einstellungen von n8n stimmt.
- Beim Öffnen eines Promotion-Branches, den n8n 3.8.0 oder neuer geschrieben hat, nennt eine Fehlermeldung die benötigte Version.

[Vollständige Versionshinweise](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.6)`,
    pl_PL: `Zaktualizowano n8n do wersji 3.7.6.

- Jeśli n8n pobiera role w projektach zespołowych od dostawcy logowania jednokrotnego, użytkownik, którego logowanie nie zawiera ról projektowych, traci teraz dostęp do wszystkich projektów zespołowych. Przed aktualizacją sprawdź, czy nazwa oświadczenia (claim) z rolami projektowymi w ustawieniach SSO w n8n jest poprawna.
- Otwarcie gałęzi promocji zapisanej przez n8n 3.8.0 lub nowszą wyświetla błąd z nazwą wymaganej wersji.

[Pełne informacje o wydaniu](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.6)`,
    fr_FR: `n8n mis à jour vers 3.7.6.

- Si n8n reprend les rôles des projets d'équipe depuis votre fournisseur d'authentification unique, un utilisateur dont la connexion ne contient aucun rôle de projet perd désormais l'accès à tous les projets d'équipe. Avant la mise à jour, vérifiez que le nom du claim des rôles de projet est correct dans les paramètres SSO de n8n.
- L'ouverture d'une branche de promotion écrite par n8n 3.8.0 ou une version ultérieure affiche une erreur qui indique la version requise.

[Notes de version complètes](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.6)`,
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
