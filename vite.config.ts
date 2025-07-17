import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import UniPages from '@uni-helper/vite-plugin-uni-pages'
import UniLayouts from '@uni-helper/vite-plugin-uni-layouts'
import { uniuseAutoImports } from '@uni-helper/uni-use'

// import { viteMockServe } from 'vite-plugin-mock'

// https://vitejs.dev/config/
export default async () => {
  /**
   * 为兼容 @dcloudio/vite-plugin-uni 采用 CJS ，而 UnoCSS 只支持 ESM
   * @see https://github.com/dcloudio/uni-app/issues/4815
   */
  const Unocss = await import('unocss/vite').then(i => i.default)

  return defineConfig({
    resolve: {
      alias: {
        '~/': `${resolve(__dirname, 'src')}/`,
        '@src': `${resolve(__dirname, 'src')}`,
        '@custom_types': `${resolve(__dirname, 'src/@custom_types')}`,
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['legacy-js-api'],
        },
      },
    },
    plugins: [
      /**
     * vite-plugin-uni-pages
     * @see https://github.com/uni-helper/vite-plugin-uni-pages
     */
      UniPages(),
      /**
       * vite-plugin-uni-layouts
       * @see https://github.com/uni-helper/vite-plugin-uni-layouts
       */
      UniLayouts(),
      /**
      * unocss
      * @see https://github.com/antfu/unocss
      * see unocss.config.ts for config
      */
      Unocss(),
      // https://github.com/antfu/unplugin-auto-import
      AutoImport({
        imports: ['vue', '@vueuse/core', 'uni-app',
          uniuseAutoImports(),
          {
            pinia: ['storeToRefs'],
          },
          /**
           * uni-use-router 更加贴全 vue-router 的跳转方式
           * @see https://github.com/Ares-Chang/uni-use-router
           */
          {
            'uni-use-router': ['useRoute', 'useRouter'],
          },
        ],
        dts: true,
        dirs: ['./src/composables', './src/utils'],
        vueTemplate: true
      }),
      /**
       * unplugin-vue-components 按需引入组件
       * 注意：需注册至 uni 之前，否则不会生效
       * @see https://github.com/antfu/vite-plugin-components
       */
      Components({
        dts: 'src/components.d.ts',
      }),
      uni(),
    ],
  })
}
