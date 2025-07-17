<script setup lang="ts">

const props = defineProps<{
  label?: string
  color?: string
  sizes?: string
}>()

const colorClass = ref(props.color ? props.color : 'bg-black')
const sizeClass = ref(props.sizes ? props.sizes : 'h-10')
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div w-full center text-white rounded-full :class="[colorClass, sizeClass]" @click="$emit('click')">
    <label>{{ label }}</label>
    <slot></slot>
  </div>
</template>
