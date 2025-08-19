import type { IUser } from '@src/types'

export const defaultSettings = {
  lastSeen: false,
  darkMode: false,
  borderedTheme: false,
  allowNotifications: false,
  keepNotifications: false,
}

export const defaultUser = {
  userCode: '',
  userName: '请先登录',
  lastSeen: new Date().getTime(),
  mobile: 18987654321,
  avatar: 'https://koala.techwork.cloud/0008.jpg',
  token: '',
} as IUser

export default {
  defaultSettings,
  defaultUser,
} as const
