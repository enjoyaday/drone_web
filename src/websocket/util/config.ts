// import { ELocalStorageKey } from '/@/types/enums'
import { CURRENT_CONFIG } from '/@/utils/Constant'
import { Session } from '/@/utils/storage';

export function getWebsocketUrl () {
  // const token: string = localStorage.getItem(ELocalStorageKey.Token) || '' as string
  const url = CURRENT_CONFIG.websocketURL + '?drone-auth=' + Session.get(Session.tokenName)
  return url
}
