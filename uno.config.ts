import {
  defineConfig,
  presetIcons,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'
import { presetUni } from '@uni-helper/unocss-preset-uni'
import { animatedUno } from 'animated-unocss'

export default defineConfig({
  presets: [
    // animatedUno
    animatedUno(),
    // 由 Iconify 提供支持的纯 CSS 图标解决方案
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      },
    }),
    /**
     * unocss uni-app 小程序预设
     * @see https://github.com/uni-helper/unocss-preset-uni
     */
    presetUni({
      remRpx: false,
      uno: {
        dark: 'class',
      },
    }),
  ],
  theme: {
    breakpoints: {
      xs: '0px',
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      xxl: '1600px',
    },
  },
  rules: [
    ['animate-route', { 'animation': 'routeAnimation 1.5s ease-in-out infinite' }],
    [/^keyframes-route$/, () => `
        @keyframes routeAnimation {
            0% { transform: translateX(0); opacity: 0.6; }
            50% { transform: translateX(-5px); opacity: 1; }
            100% { transform: translateX(0); opacity: 0.6; }
        }`
      ]
    ],
  /**
   * 自定义快捷语句
   * @see https://github.com/unocss/unocss#shortcuts
   */
  shortcuts: [
    // <p> 统一设置样式快捷指令, 针对不同场景设置字体的大小 颜色 透明度 间距 行高
    [/^typography-(\d?[a-z]+)-default(?:-([a-z]+))?(?:-(\d+))?-(\d+)$/, ([, s, w, o, l]) =>
      `outline-none text-${s} text-black font-${w} opacity-${o} leading-${l} tracking-[0.16px]`],
    [/^typography(?:-(\d?[a-z]+))?(?:-([a-z]+))?(?:-(\d+))?(?:-([a-z]+))?-(\d+)$/, ([, s, c, o, w, l]) =>
      `outline-none text-${s} text-${c}-${o || 500} font-${w} leading-${l} tracking-[0.16px]`],
    ['center', 'flex justify-center items-center'],
    ['app-theme-shadow', 'shadow-[0_30px_30px_-15px_rgba(0,0,0,0.2)]'],
  ],
  transformers: [
    transformerDirectives(), // 启用 @apply 功能
    transformerVariantGroup(), // 启用 () 分组功能
  ],
})
