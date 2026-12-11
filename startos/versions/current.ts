import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangelogUrl =
  'https://github.com/n8n-io/n8n/blob/n8n%403.5.6/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '3.5.6:1',
  releaseNotes: {
    en_US: 'Maintenance release with no user-visible changes.',
    es_ES: 'Versión de mantenimiento sin cambios visibles para el usuario.',
    de_DE: 'Wartungsversion ohne für Nutzer sichtbare Änderungen.',
    pl_PL: 'Wydanie konserwacyjne bez zmian widocznych dla użytkownika.',
    fr_FR: 'Version de maintenance sans changement visible pour l’utilisateur.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
