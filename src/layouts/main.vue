<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()
const windowHeight = ref(uni.getWindowInfo().windowHeight)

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
      :style="[settingBackground ? '' : `background-image: url('src/assets/images/index_bg.png');background-position: top -30px right 0px;`]"
    >
      <slot />
    </div>
  </div>
</template>
