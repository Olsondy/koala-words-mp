<script setup lang="ts">
import { ref } from 'vue'
import useStore from '@src/stores'

const props = defineProps<{
  hasNavbar?: boolean
  navbarTitle?: string
  hasLeftArrow?: boolean
  leftDisabled?: boolean
  leftClick?: () => void
}>()

const store = useStore()
const windowHeight = ref(uni.getWindowInfo().windowHeight)
const navBarHeight = ref(40) // navbar的高度，单位px
const navBarTop = ref(30) // 内边距高度，单位px
const statusBarHeight = ref(50)
const menuBarWidth = ref(0)

onMounted(() => {
  // #ifdef MP-WEIXIN
  statusBarHeight.value = uni.getWindowInfo().statusBarHeight ?? 0
  const { top, height, width } = uni.getMenuButtonBoundingClientRect()
  // 判断胶囊按钮信息是否成功获取
  if (top && top !== 0 && height && height !== 0 && width && width !== 0) {
    // 获取成功进行计算
    navBarHeight.value = (top - statusBarHeight.value) * 2 + height
    menuBarWidth.value = width
    navBarTop.value = top
  }
  else {
    // 获取失败使用默认的高度
    navBarHeight.value = store.appPlatform === 'android' ? 48 : 40
  }
  // #endif
})
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div class="xs:block h-100vh">
    <wd-navbar
      v-if="props.hasNavbar" :left-arrow="hasLeftArrow" :left-disabled="leftDisabled"
      :title="props.navbarTitle" :custom-class="isDark ? `bg-color-dark` : `bg-color-white`"
      :custom-style="`padding-top:${statusBarHeight}px;height: ${navBarHeight}px; !important;`" :bordered="false"
      @click-left="props.leftClick"
    />
    <!-- container -->
    <div :style="`height: ${windowHeight - navBarHeight - statusBarHeight}px`">
      <slot :height="`${windowHeight - navBarHeight - statusBarHeight}`"/>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.wd-navbar__title) {
  display: flex;
  justify-content: start;
  align-items: center;
  font-size: 20px;
  font-weight: normal;
}

:deep(.bg-color-dark) {
  @apply 'app-nav-bg-color'
}

:deep(.bg-color-dark) {
  .wd-navbar__title,.wd-navbar__arrow {
    @apply 'text-white!'
  }
}

:deep(.bg-color-white) {
  @apply 'bg-white text-black'
}
</style>
