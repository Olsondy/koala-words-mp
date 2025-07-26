<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()
const windowHeight = ref(uni.getWindowInfo().windowHeight)
const bgUrl = ref('https://636c-cloud1-1g4oodgt0aed78ae-1371180631.tcb.qcloud.la/index_bg_new.webp?sign=1cf94c8b197106ff6bd746c66d89ece3&t=1753504843')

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
      :class="[settingBackground ? 'bg-white bg-none' : 'bg-no-repeat bg-[length:700px_200px]'] "
      :style="[settingBackground ? '' : `background-image: url('${bgUrl}') ;background-position: top 0px left -150px;`]"
    >
      <slot />
    </div>
  </div>
</template>
