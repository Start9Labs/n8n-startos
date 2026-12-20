import { i18n } from './i18n'
import { primaryUrl } from './primaryUrl'
import { sdk } from './sdk'
import {
  uiHostId,
  uiInterfaceId,
  uiPort,
  webhooksHostId,
  webhooksInterfaceId,
  webhooksPort,
} from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const uiMulti = sdk.MultiHost.of(effects, uiHostId)
  const uiMultiOrigin = await uiMulti.bindPort(uiPort, {
    protocol: 'http',
  })
  const preferredLauncherAddress = await primaryUrl.bestUsable(effects).const()

  const ui = sdk.createInterface(effects, {
    name: i18n('Web UI'),
    id: uiInterfaceId,
    description: i18n('The n8n workflow automation editor'),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
    preferredLauncherAddress,
  })

  const uiReceipt = await uiMultiOrigin.export([ui])

  // A host of its own, not a second binding on the UI host: a public domain is
  // attached to a host but switched on per binding, so sharing one would leave
  // the domain sitting on the Web UI binding too, one click from publishing the
  // editor.
  //
  // Exported unconditionally, like the UI. An exported interface is reachable
  // on the LAN by default and nothing here is published until the owner adds an
  // address, so there is nothing to gate this on — and revoking it whenever the
  // webhook URL choice changed would take the address away from anything
  // already calling it.
  const webhooksMulti = sdk.MultiHost.of(effects, webhooksHostId)
  const webhooksMultiOrigin = await webhooksMulti.bindPort(webhooksPort, {
    protocol: 'http',
  })

  const webhooks = sdk.createInterface(effects, {
    name: i18n('Webhooks'),
    id: webhooksInterfaceId,
    description: i18n(
      'Incoming production webhooks. No editor and no sign-in page.',
    ),
    // api, not ui: there is no page here to open, and StartOS only offers Open
    // UI on a ui interface.
    type: 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })

  const webhooksReceipt = await webhooksMultiOrigin.export([webhooks])

  return [uiReceipt, webhooksReceipt]
})
