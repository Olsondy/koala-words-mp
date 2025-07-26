import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages'

export default defineUniPages({
  pages: [],
  globalStyle: {
    'navigationBarBackgroundColor': '@navBgColor',
    'navigationBarTextStyle': '@navTxtStyle',
    'backgroundColor': '@bgColor',
    'backgroundTextStyle': '@bgTxtStyle',
    'backgroundColorTop': '@bgColorTop',
    'backgroundColorBottom': '@bgColorBottom',
    'navigationStyle': 'custom',
    'disableScroll': true,
    'app-plus': {
      titleNView: false, // 移除 H5、APP 顶部导航
      animationType: 'slide-in-bottom',
      animationDuration: 200,
    },
  },
})
