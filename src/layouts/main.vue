<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()
const windowHeight = ref(uni.getWindowInfo().windowHeight)
const bgUrl = ref('https://koala.techwork.cloud/assets/main_nav_bg.webp')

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
