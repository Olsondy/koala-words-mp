<script setup lang="ts">
const instance = getCurrentInstance()
const sidebarHeight = ref()
const windowHeight = ref(uni.getWindowInfo().windowHeight)
onMounted(() => {
  // #ifdef MP-WEIXIN 
  // 只有微信小程序需要获取, 因为渲染时子组件会多一层view组件
  const navigation = uni.createSelectorQuery().in(instance).select('.navigation')
  navigation.boundingClientRect((data: any) => {
    // console.log('================== header data', data)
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
      class="md:grow-0 xs:grow-1"
    />
  </div>
</template>
