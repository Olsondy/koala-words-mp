<script setup lang="ts">
const instance = getCurrentInstance()
const sidebarHeight = ref()
const windowHeight = ref(uni.getWindowInfo().windowHeight)
onMounted(() => {
  // #ifdef MP-WEIXIN
  const explainHeader = uni.createSelectorQuery().in(instance).select('.navigation')
  explainHeader.boundingClientRect((data: any) => {
    console.log('================== header data', data)
    if (data?.height) {
      sidebarHeight.value = windowHeight.value - data.height - data.top
    }
  }).exec()
  // #endif
})
</script>

<template>
  <div class="h-full flex overflow-hidden xs:relative md:static md:flex-row xs:flex-col">
    <!-- navigation-bar -->
    <Navigation class="navigation xs:order-0 md:order-none" />

    <!-- sidebar -->
    <Sidebar
      :height="`${sidebarHeight}px`"
      class="scrollbar-hidden md:grow-0 xs:grow-1 md:overflow-visible xs:overflow-y-scroll"
    />
  </div>
</template>
