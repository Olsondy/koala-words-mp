import { createI18n } from 'vue-i18n'
import en from './en.json'
import zhHans from './zh-Hans.json'
import zhHant from './zh-Hant.json'

// 设置国际化
if (!uni.getStorageSync('koala_locale') && uni.getLocale()) {
  uni.setStorageSync('koala_locale', uni.getLocale())
}
console.log('==========> get app storage localization information', uni.getStorageSync('koala_locale'))

const i18n = createI18n({
  // 使用 Composition API 模式，则需要将其设置为false
  legacy: false,
  globalInjection: true,
  locale: uni.getStorageSync('koala_locale'),
  messages: {
    'en': {
      ...en,
      'user.onlineTime': ({ list }: any) => `Online time: ${list(0)} days  `,
      'profile.appearance.languageConfirmMsg': ({ list }: any) => `Are you sure you want to switch the language to [${list(0)}]`,

    },
    'zh-Hans': {
      ...zhHans,
      'user.onlineTime': ({ list }: any) => `在线时间 ${list(0)} `,
      'profile.appearance.languageConfirmMsg': ({ list }: any) => `确认切换语言为[${list(0)}]`,
    },
    'zh-Hant': {
      ...zhHant,
      'user.onlineTime': ({ list }: any) => `在线时间 ${list(0)} `,
      'profile.appearance.languageConfirmMsg': ({ list }: any) => `確認切換語言為[${list(0)}]`,
    },
  },
})

export default i18n
