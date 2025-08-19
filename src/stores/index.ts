import { defineStore } from 'pinia'
import type { Ref } from 'vue'
import { computed, ref } from 'vue'
import LoginApi from '@src/api/login-api'
import type { WechatLoginBody } from '@src/types'

import defaults from '@src/stores/defaults'
import type { ActionSheetDict, ISettings, IUser, ToastInstance } from '@src/types.ts'

const useStore = defineStore('koala', () => {
  // local storage
  const storageLocale = uni.getStorageSync('koala')
  let storage
  if (storageLocale) {
    storage = JSON.parse(storageLocale)
  }
  // app keyboardHeight height
  const keyboardHeight = ref(0)
  const appLocale = ref(uni.getStorageSync('koala_locale'))
  // app status refs
  const networkStatus = ref(false)
  const appId = ref('')
  const appPlatform = ref('mp-weixin')
  const status = ref('idle')
  const delayLoading = ref(true)
  const requestLoading = ref(false)
  const getStatus = computed(() => status)
  // app data refs
  const userInfo: Ref<IUser> = ref(defaults.defaultUser)
  const settings: Ref<ISettings> = ref(storage?.settings || defaults.defaultSettings)

  // ui refs
  const activeSidebarComponent = ref('dashboard')
  const toastInstance: Ref<ToastInstance> = ref({ type: 'show', msg: '', msgCode: 0 })
  // 语种库
  const languageList = ref<ActionSheetDict []>([
    {
      name: 'English',
      value: 'en',
    },
    {
      name: '中文-简体',
      value: 'zh-Hans',
    },
    {
      name: '中文-繁體',
      value: 'zh-Hant',
    },
  ])

  // 刷新用户信息
  const refreshUserInfo = async () => {
    // TODO
  }

  const login = async () => {
    // #ifdef MP-WEIXIN
    wx.login({
      success(res) {
        if (res.code) {
          LoginApi.login({ loginCode: res.code } as WechatLoginBody)
            .then((resp) => {
              // 发起网络请求
              console.log(`======> 登录成功！${resp}`)
            })
        }
        else {
          console.log(`登录失败！${res.errMsg}`)
        }
      },
    })
    // #endif
  }

  return {
    // status refs
    networkStatus,
    appId,
    appPlatform,
    delayLoading,
    requestLoading,
    status,
    getStatus,
    keyboardHeight,
    appLocale,
    // data refs
    settings,
    userInfo,
    // ui refs
    activeSidebarComponent,
    toastInstance,
    languageList,
    refreshUserInfo,
    login,
  }
})

export default useStore
