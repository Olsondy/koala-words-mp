import type { IUser } from '@src/types'

export const defaultSettings = {
  lastSeen: false,
  readReceipt: false,
  joiningGroups: false,
  privateMessages: false,
  darkMode: false,
  borderedTheme: false,
  allowNotifications: false,
  keepNotifications: false,
}

export const defaultUser = {
  userId: '1',
  userCode: '92632652',
  userName: '测试账号jldsds',
  lastSeen: new Date().getTime(),
  mobile: 18987654321,
  email: 'tatda@qq.com',
  avatar: 'https://moy.olsond.tech/avatar/avatar_gaming.jpg',
  token: 'fakeToken',
} as IUser

export const defaultContactsList = [{
  id: '1',
  name: 'test1',
  dept: 'test2',
}, {
  id: '1',
  name: 'test1',
  dept: 'test2',
}, {
  id: '1',
  name: 'test1',
}, {
  id: '1',
  name: 'test1',
}, {
  id: '1',
  name: 'test1',
}]

export default {
  defaultSettings,
  defaultUser,
  defaultContactsList,
} as const
