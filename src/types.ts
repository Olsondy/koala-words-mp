import type { InjectionKey } from 'vue'

export interface WechatLoginBody {
  /** 客户端 ID */
  loginCode?: string
}

/** login token data */
export interface LoginToken {
  /** 授权令牌 */
  access_token?: string
  /** 应用id */
  client_id?: string
  /** 授权令牌 access_token 的有效期 */
  expire_in?: number
  /** 用户 openid */
  openid?: string
  /** 刷新令牌 refresh_token 的有效期 */
  refresh_expire_in?: number
  /** 刷新令牌 */
  refresh_token?: string
  /** 令牌权限 */
  scope?: string
}

export interface IUser {
  userCode?: string
  userName: string
  mobile?: number
  token: string
  lastSeen: number
}

export interface ISettings {
  lastSeen: boolean
  darkMode: boolean
  borderedTheme: boolean
  allowNotifications: boolean
  keepNotifications: boolean
}

export interface ToastInstance {
  type: string
  msg: string
  msgCode?: number
}

export interface ActionSheetDict {
  name: string
  value: string
}

interface NextQuestionProvider {
  toggleExplainPanel: () => void
  againQuestion: () => void
}

export const nextQuestionKey: InjectionKey<NextQuestionProvider> = Symbol('nextQuestion')
