<script setup lang="ts">
const props = defineProps<{
  label?: string
  color?: string
  sizes?: string
  animateClass?: string
  customerClass?: string
  disabled?: false | true
}>()
const emit = defineEmits(['click'])
const handlerClick = () => {
  console.log('disabled', props.disabled)
  if (!props.disabled) {
    emit('click')
  }
}

const colorClass = ref(props.color ? props.color : 'app-btn-color text-white')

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

const disabledClass = computed(() => {
  return props.disabled ? 'opacity-60!' : ''
})
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div class="w-full flex rounded-full" :class="[colorClass, sizeClass, animateClass, customerClass, disabledClass]" @click="handlerClick">
    <div class="inner w-full center">
      <span :class="fontSize">{{ label }}</span>
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
.border-animate {
  position: relative;
  border: 2px solid black;
  border-radius: 10px !important;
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
    border-radius: 10px !important;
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
  .inner {
    position: relative;
    inset: 0px;
    padding: 1em;
    overflow: hidden;
    transition: inherit;
  }
}

.white-shine-badge {
  .inner::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(-65deg, #0000 40%, #fff7 50%, #0000 70%);
    background-size: 200% 100%;
    background-repeat: no-repeat;
    animation: thing 3s ease infinite;
  }
}

@keyframes thing {
  0% {
    background-position: 130%;
    opacity: 1;
  }

  to {
    background-position: -166%;
    opacity: 0;
  }
}
</style>
