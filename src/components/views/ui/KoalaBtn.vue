<script setup lang="ts">
const props = defineProps<{
  label?: string
  color?: string
  sizes?: string
  animateClass?: string
}>()
const emit = defineEmits(['click'])
const colorClass = ref(props.color ? props.color : 'bg-black text-white')

const fontSize = computed(() => {
  if (props.sizes === 'small') {
    return 'text-xs'
  }
  else if (props.sizes === 'large') {
    return 'text-lg'
  }
  return 'text-sm'
})

const sizeClass = computed(() => {
  if (props.sizes === 'small') {
    return 'h-8'
  }
  else if (props.sizes === 'large') {
    return 'h-15'
  }
  return 'h-10'
})
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div class="w-full center rounded-full" :class="[colorClass, sizeClass, animateClass]" @click="emit('click')">
    <span :class="fontSize">{{ label }}</span>
    <slot />
  </div>
</template>

<style scoped lang="scss">
.border-animate {
  position: relative;
  border: 2px solid black;
  border-radius: 999px;
  cursor: pointer;
  &::before,
  &::after {
    content: "";
    position: absolute;
    top: -5px;
    left: -5px;
    right: -5px;
    bottom: -5px;
    border: 1px solid black;
    transition: all .5s;
    animation: clippath 3s infinite linear;
    border-radius: 999px;
  }

  &::after {
    animation: clippath 3s infinite -1.5s linear;
  }
}
@keyframes clippath {
  0%,
  100% {
    clip-path: inset(0 0 98% 0);
  }
  25% {
    clip-path: inset(0 98% 0 0);
  }
  50% {
    clip-path: inset(98% 0 0 0);
  }
  75% {
    clip-path: inset(0 0 0 98%);
  }
}

.white-shine-badge {
  position: relative;
  &::before {
    content: '';
    position: absolute;
    top: 0;
    width: 15%;
    height: 100%;
    transform: skewX(-20deg);
    background: linear-gradient(90deg,
        transparent,
        rgba(255, 255, 255, 0.7),
        transparent);
    animation: whiteShine 2.5s infinite;
  }
}

@keyframes whiteShine {
  0% {
    left: 0%;
  }
  20% {
    left: 100%; /* 这个20%控制流光何时到达右侧 */
  }

  100% {
    left: 200%;
  }
}
</style>
