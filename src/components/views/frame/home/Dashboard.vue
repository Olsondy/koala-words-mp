<script setup lang="ts">
onMounted(() => {

})
</script>`

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div relative flex flex-col />
</template>

<style scoped>
</style>
