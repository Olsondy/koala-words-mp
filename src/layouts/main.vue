<script setup lang="ts">

const windowHeight = ref(uni.getWindowInfo().windowHeight)
</script>

<template>
  <div :class="{
      dark: isDark,
    }" :style="{ height: `${windowHeight}px`}">
    <div h-full class=" bg-white dark:bg-stone-600">
      <slot></slot>
    </div>
  </div>
</template>
