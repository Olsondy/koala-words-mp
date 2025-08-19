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
      class="group relative h-5rem text-center leading-8 focus:outline-none" :title="props.title"
      :aria-label="props.notifications ? `${props.title} ${props.notifications} new notifications` : props.title"
    >
      <view>
        <i class="h6 w6" :class="[`i-carbon-${icon}`, props.active ? 'text-black' : 'app-text-sub-color']" />
        <!--        <div class="t-icon" :class="[props.active ? `iconfont-${props.icon}-active` : `iconfont-${props.icon}`]"/>  -->
      </view>
      <!-- notification pill -->
      <div
        v-if="props.notifications"
        class="absolute right-1 top-4 h-4 w-4 flex items-center justify-center border border-white rounded-full bg-indigo-400 text-xs text-white outline-none transition duration-500 dark:border-gray-800"
      >
        <span class="text-[8px]">{{ props.notifications }}</span>
      </div>
      <div class="nav-title text-lg" :class="[props.active ? 'active' : 'app-text-sub-color']">
        {{ props.title }}
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.nav-title {
  position: relative;
  transition: all 0.2s linear;
}
.nav-title::after {
  content: "";
  position: absolute;
  left: 50%;
  top:100%;
  border-bottom: 2px solid #000;
  transition: 0.2s all linear;
  transform: translateX(-50%) scaleX(0);
}

.nav-title.active {
  &::after {
    position: absolute;
    width:100%;
    transform: translateX(-50%) scaleX(1);
  }
}
</style>
