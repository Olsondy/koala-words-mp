import type { InjectionKey } from 'vue'

export interface IBaseResponse<T> {
  success: boolean
  msgCode: number | null
  code: number | null
  msg: string | null
  data: T | null
}

export interface IPageData<T> {
  total: number
  list: T[] | null
}

export interface IUser {
  userId?: string
  userCode?: string
  userName: string
  mobile?: number
  email: string
  avatar: string
  token: string
  lastSeen: number
  contacts?: IContact[]
}

export interface IContact {
  userId?: string
  userCode?: string
  userName: string
  sex?: string
  mobile?: number
  email: string
  avatar?: string
  lastSeen?: number
  friendsUserCode?: string
  friendsName?: string
  secretWord?: string
  blockState?: boolean
  [d: string]: any
}

export interface ISettings {
  lastSeen: boolean
  readReceipt: boolean
  joiningGroups: boolean
  privateMessages: boolean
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
