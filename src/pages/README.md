# 约定式路由

将在此目录中自动生成具有相同文件结构的 UniAPP 路由。查看 [`@uni-helper/vite-plugin-uni-pages`](https://github.com/uni-helper/vite-plugin-uni-pages) 了解更多详情。

**因需动态插入路由，所以放弃使用 UniAPP 的原 `pages.json` 方案，改用维护 `pages.config.ts` 文件，并同步至 `pages.json`。**

## 页面布局

此页面如使用了插件  [`vite-plugin-uni-layouts`](https://github.com/uni-helper/vite-plugin-uni-layouts)提供的布局方式

```html
<route lang="yaml">
layout: home
</route>
```

渲染时会将此SFC组件作为子组件,渲染到`layouts`目录下的布局组件`home`中

## 路径别名

`~/` 是别名为 `./src/` 的文件夹。

例如，原始为:

```ts
import { isDark } from '../../../../composables'
```

现在你可以使用：

```ts
import { isDark } from '~/composables'
