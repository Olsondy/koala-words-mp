<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()
const windowHeight = ref(uni.getWindowInfo().windowHeight)
const bgUrl = ref('https://636c-cloud1-1g4oodgt0aed78ae-1371180631.tcb.qcloud.la/index_bg.webp?sign=63d859665bfe933112edce76ff348cb8&t=1753456760')

const settingBackground = computed(() => {
  return store.activeSidebarComponent === '' || store.activeSidebarComponent === 'dashboard'
})
</script>

<template>
  <div
    :class="{
      dark: isDark,
    }" :style="{ height: `${windowHeight}px` }"
  >
    <div
      class="h-full dark:app-theme-color"
      :class="[settingBackground ? 'bg-white bg-none' : 'bg-cover'] "
      :style="[settingBackground ? '' : `background-image: url('${bgUrl}');background-position: top -30px right 0px;`]"
    >
      <slot />
    </div>
  </div>
</template>
