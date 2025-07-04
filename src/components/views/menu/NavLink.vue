<script setup lang="ts">
const props = defineProps<{
  icon?: string
  title?: string
  notifications?: number
  active?: boolean
}>()
</script>

<template>
  <div class="md:mb-6 xs:mb-0">
    <div
      class="group relative h-4rem w-3rem text-center leading-8 focus:outline-none" :title="props.title"
      :aria-label="props.notifications ? `${props.title} ${props.notifications} new notifications` : props.title"
    >
      <view>
        <i class="h6 w6" :class="[`i-carbon-${icon}`, props.active ? 'app-theme-background-color' : 'text-gray-3']"/>
        <!--        <div class="t-icon" :class="[props.active ? `iconfont-${props.icon}-active` : `iconfont-${props.icon}`]"/>  -->
      </view>
      <!-- notification pill -->
      <div
        v-if="props.notifications"
        class="absolute right-1 top-4 h-4 w-4 flex items-center justify-center border border-white rounded-full bg-indigo-400 text-xs text-white outline-none transition duration-500 dark:border-gray-800"
      >
        <span class="text-[8px]">{{ props.notifications }}</span>
      </div>
      <p class="typography-xl-default-extrabold-40-4" :class="[props.active ? 'app-theme-background-color underline underline-offset-8px' : 'text-gray-4']">
        {{ props.title }}
      </p>
    </div>
  </div>
</template>
