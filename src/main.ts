import { createSSRApp } from 'vue'
import * as Pinia from 'pinia'

import App from './App.vue'
// 国际化
import i18n from './locale'
// 按照tailwind规则重置默认样式
import '@unocss/reset/tailwind.css'
import 'uno.css'
// @unocss-include
import './unocss-icon'

export function createApp() {
  const app = createSSRApp(App)
  app.use(Pinia.createPinia())
  app.use(i18n)
  return {
    app,
    Pinia,
  }
}
