<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()
const windowHeight = ref(uni.getWindowInfo().windowHeight)

const settingBackground = computed(() => {
  return store.hasBackground && store.activeSidebarComponent === 'my'
})
</script>

<template>
  <div
    :class="{
      dark: isDark,
    }" :style="{ height: `${windowHeight}px` }"
  >
    <div
      class="h-full bg-white dark:app-theme-color"
      :class="[settingBackground ? 'bg-[url(./src/assets/images/index_bg.png)] bg-cover' : 'bg-white'] "
      :style="[settingBackground ? `background-position: top -30px right 0px;` : '']"
    >
      <slot />
    </div>
  </div>
</template>
