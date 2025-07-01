<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  hasNavbar?: boolean
  whiteBackground?: boolean
  navbarTitle?: string
  hasLeftArrow?: boolean
  leftDisabled?: boolean
  leftClick?: () => void
}>()
const windowHeight = ref(uni.getWindowInfo().windowHeight)
const navBarTop = ref(30) // 内边距高度，单位px
const navBarHeight = ref(70) // navbar的高度，单位px
const hasNavigationHeight = ref(0) // 是否是底部有导航组件高度

onMounted(() => {
  const navigationContainer = uni.createSelectorQuery().select('.navigation')
  navigationContainer.boundingClientRect((data: any) => {
    if (data?.height) {
      // console.log('================== header height', data.height)
      hasNavigationHeight.value = data.height
    }
  }).exec()
  // #ifdef MP-WEIXIN
  const menuButtonInfo = uni.getMenuButtonBoundingClientRect()
  navBarTop.value = menuButtonInfo.top
  navBarHeight.value = menuButtonInfo.height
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
  <div class="default-layout xs:block md:hidden">
    <div class="xs:block md:hidden">
      <wd-navbar
        v-if="props.hasNavbar"
        :left-arrow="hasLeftArrow"
        :left-disabled="leftDisabled"
        :title="props.navbarTitle"
        :custom-class="props.whiteBackground ? `bg-color-none` : `bg-color-primary`"
        :custom-style="`padding-top:${navBarTop}px;height: ${navBarHeight}px; !important;`"
        :bordered="false"
        @click-left="props.leftClick"
      />
    </div>
    <!-- container -->
    <div class="overflow-y-auto" :style="`height: ${windowHeight - navBarHeight - navBarTop - hasNavigationHeight}px`">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.wd-navbar__title) {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ffffff;
}

:deep(.bg-color-primary) {
  background-color: $uni-color-primary;
}

:deep(.bg-color-none) {
  background: no-repeat 150px 150px url('https://6f66-office-auto-0gzi6b7t9c656150-1258449653.tcb.qcloud.la/app-bg.jpeg?sign=de6102fd47595cf9c3f9c76870f23108&t=1726923879')
}
</style>
