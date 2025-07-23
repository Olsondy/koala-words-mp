<script setup lang="ts">
const windowHeight = ref(uni.getWindowInfo().windowHeight)
</script>

<template>
  <div
    :class="{
      dark: isDark,
    }" :style="{ height: `${windowHeight}px` }"
  >
    <div class="dark:app-theme-color h-full bg-white">
      <slot />
    </div>
  </div>
</template>
