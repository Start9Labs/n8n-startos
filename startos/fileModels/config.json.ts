import { FileHelper, smtpShape, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

const shape = z.looseObject({
  primaryUrl: z.string().optional().catch(undefined),
  smtp: smtpShape,
  // Package ids of the services Connect Local Services connected.
  connectedServices: z.array(z.string()).catch([]),
  chatHub: z.boolean().catch(false),
})

export const configJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/config.json' },
  shape,
)
