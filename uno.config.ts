import {
  defineConfig,
  presetIcons,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'
import { presetUni } from '@uni-helper/unocss-preset-uni'

export default defineConfig({
  presets: [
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
     * unocss uni-app 小程序预设 包含了基本的几个预设包 足够用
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
    ['app-color', { color: '#333333' }],
    ['app-theme-color', { 'background-color': '#333333' }],
    // 毛玻璃效果
    ['glass', {
      'background': 'rgba(255, 255, 255, 0.1)',
      'backdrop-filter': 'blur(10px)',
      '-webkit-backdrop-filter': 'blur(10px)', // 兼容 Safari
      'border': '1px solid rgba(255, 255, 255, 0.2)',
    }],
    // 带阴影的增强版
    ['glass-shadow', {
      'background': 'rgba(255, 255, 255, 0.1)',
      'backdrop-filter': 'blur(12px) saturate(160%)',
      '-webkit-backdrop-filter': 'blur(12px) saturate(160%)',
      'box-shadow': '0 4px 30px rgba(0, 0, 0, 0.1)',
      'border': '1px solid rgba(255, 255, 255, 0.3)',
    }],
    ['animate-btn-border', { animation: 'clippath 3s infinite linear' }],
    [/^keyframes-border$/, () => `
      @keyframes clippath {
          0%,
          100% {
            clip-path: inset(0 0 98% 0);
          }
          25% {
            clip-path: inset(0 98% 0 0);
          }
          50% {
            clip-path: inset(98% 0 0 0);
          }
          75% {
            clip-path: inset(0 0 0 98%);
          }
      }
    `],
    ['animate-shine', { animation: 'whiteShine 1s infinite' }],
    [/^keyframes-shine$/, () => `
      @keyframes whiteShine {
        0% { left: -100%; }
        20% { left: 100%; } 
        100% { left: 100%; }
      }
    `],
    ['animate-slide-enter', { animation: 'slide-enter 1s both 1' }],
    [/^keyframes-slide$/, () => `
      @keyframes slide-enter {
        0% { 
          transform: translateY(10px);
          opacity: 0;
        }
        100% {
          transform: translateY(0px);
          opacity: 1;
        }
      }
    `],
  ],
  /**
   * 自定义快捷语句
   * @see https://github.com/unocss/unocss#shortcuts
   */
  shortcuts: [
    [/^flex-?(col)?-(start|end|center|baseline|stretch)-?(start|end|center|between|around|evenly|left|right)?$/, ([, col, items, justify]) => {
      const cls = ['flex']
      if (col === 'col') {
        cls.push('flex-col')
      }
      if (items === 'center' && !justify) {
        cls.push('items-center')
        cls.push('justify-center')
      }
      else {
        cls.push(`items-${items}`)
        if (justify) {
          cls.push(`justify-${justify}`)
        }
      }
      return cls.join(' ')
    }],
    // <p> 统一设置样式快捷指令, 针对不同场景设置字体的大小 颜色 透明度 间距 行高
    [/^typography-default-(\d?[a-z]+)(?:-([a-z]+))?(?:-(\d+))?-(\d+)$/, ([, s, w, o, l]) =>
      `outline-none text-[#333333] text-${s} font-${w} opacity-${o} leading-${l} tracking-[0.16px]`],
    [/^typography(?:-(\d?[a-z]+))?(?:-(\[.+\]))?(?:-([a-z]+))?-(\d+)$/, ([, s, c, w, l]) =>
      `outline-none text-${s} text-${c} font-${w} leading-${l} tracking-[0.16px]`],
    [/^typography(?:-(\d?[a-z]+))?(?:-([a-z]+))?(?:-(\d+))?(?:-([a-z]+))?-(\d+)$/, ([, s, c, o, w, l]) => {
      return `outline-none text-${s} text-${c}-${o || 500} font-${w} leading-${l} tracking-[0.16px]`
    }],
    ['glass-panel', 'glass-shadow'],
    ['center', 'flex justify-center items-center'],
    ['app-default-shadow', 'shadow-[0_30px_30px_-15px_rgba(0,0,0,0.2)]'],
    ['app-text-color', 'text-[#333333]'],
    ['app-text-sub-color', 'text-[#DCDCDC]'],
    ['app-bg-color', 'bg-[#F2F2EE]'],
    ['app-bg-sub-color', 'bg-[#F9F9F9]'],
    ['app-bg-white-color', 'bg-[#F4F2EE]'],
    ['app-btn-color', 'bg-[#333333]'],
    ['app-nav-bg-color', 'bg-[#333333]'],
    ['app-border-color', 'border-[#333333]'],
    ['app-border-sub-color', 'border-[#DCDCDC]'],
    ['app-active-color', 'text-[#F59100]'],
    ['app-text-active-color', 'text-[#825000]'],
    ['app-text-error-color', 'text-[#F95122]'],
    ['app-text-success-color', 'text-[#2CA470]'],
  ],
  transformers: [
    transformerDirectives(), // 启用 @apply 功能
    transformerVariantGroup(), // 启用 () 分组功能
  ],
})
