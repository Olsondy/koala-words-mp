<script setup lang="ts">
const hasFlipped = ref(false)
</script>`

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div
    :class="['card h-full relative cursor-pointer transition-transform duration-700 perspective-1000 perspective-origin-center', hasFlipped && 'rotate-y-180']">
    <!-- front Face -->
    <div class="absolute inset-0 top-0 left-0 flex flex-col items-center my-2 bg-gradient-to-b from-sky-200/20 to-slate-50 
    rounded-xl app-theme-shadow backdrop-blur-lg backface-hidden">
      <div class="flex flex-col items-center justify-center basis-3/4">
        <span class="text-[40px] dark:text-black">construction</span>
        <div
          class=" flex items-center justify-center w-14 h-14 mt-5 bg-white rounded-full cursor-pointer app-theme-shadow">
          <i class="w-7 h-7 i-hugeicons-volume-high dark:text-black" />
        </div>
      </div>
      <div class="basis-1/4" @click="hasFlipped = !hasFlipped">
        <span class="text-lg underline underline-offset-8px dark:text-black">详细释义</span>
      </div>
    </div>
    <!-- Back Face -->
    <div class="absolute inset-0 top-0 left-0 flex flex-col my-2 p-4 bg-gradient-to-b from-sky-200/20 to-slate-50 
    rounded-xl app-theme-shadow backdrop-blur-lg backface-hidden rotate-y-180">
      <div class="h-[20%] mb-2 flex flex-col">
        <div class="flex flex-row items-center mb-3">
          <div class="mr-4"><span class="text-2xl dark:text-black">construction</span></div>
          <div><i class="w-6 h-6 i-hugeicons-volume-high text-gray-5" /></div>
        </div>
        <div class="h-[20%]">
          <div class="flex flex-row items-center mb-3 typography-xs-dark-300-normal-4">
            <div class="basis-1/7">adj.</div>
            <div>珍贵的;宝贵的;</div>
          </div>
          <div class="flex flex-row items-center mb-3 typography-xs-dark-300-normal-4">
            <div class="basis-1/7">v.</div>
            <div>珍贵的;宝贵的;</div>
          </div>
        </div>
      </div>
      <wd-divider custom-class="customer-divider">
        <span class="typography-xs-dark-300-extralight-4">托福阅读原文</span>
      </wd-divider>
      <div class="h-[45%] flex items-center justify-center overflow-y-auto overflow-y-scroll">
        <div class="h-full">
          <div class="mb-2 typography-xs-dark-300-normal-4">
            <span class="text-pretty leading-5.5">The scientist kept his <label class="font-bold">prized</label> fossil
              in a lockedcase, showing it only to special visitors.</span>
          </div>
          <div class="mb-2 typography-xs-gray-500-light-4">
            <span
              class="text-pretty leading-5.5">(科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。科学家把他珍贵的化石锁在柜子里，只在特殊来访者面前展示。)从“locked
              case(上锁的柜子)”和“only
              tospecialvisitors”可以推断,这个化石是非常珍视的。</span>
          </div>
        </div>
      </div>
      <wd-divider custom-class="customer-divider">
        <span class="typography-xs-dark-300-extralight-4">相关词汇</span>
      </wd-divider>
      <div class="h-[15%]"></div>
      <div class="flex" @click="hasFlipped = !hasFlipped">
        <div class="absolute right-0 bottom-3 flex items-center justify-center w-8 h-5 
        rounded-l-full bg-gradient-to-b from-sky-200/50 border-y border-l border-sky-600">
          <i class="i-bi-phone-flip w-4 h-4 dark:text-black" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .card {
    transform-style: preserve-3d;
  }
  :deep(.customer-divider) {
    padding: 0 !important
  }
</style>
