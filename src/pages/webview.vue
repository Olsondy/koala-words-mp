<script setup lang="ts">
const { url } = defineProps<{ url: string }>()
console.log('url', url)
</script>

<template>
  <web-view :src="url" />
</template>
