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
    rounded-xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.2)] backdrop-blur-lg backface-hidden">
      <div class="flex items-center justify-center h-30">
        <span class="text-[40px]">construction</span>
      </div>
      <div class="h-40">
        <div class="flex items-center justify-center w-12 h-12 bg-white rounded-full cursor-pointer shadow-xl">
          <i class="w-6 h-6 i-hugeicons-volume-high" />
        </div>
      </div>
      <div class="h-20" @click="hasFlipped = !hasFlipped">
        <span class="typography-base-default-normal-60-0 underline underline-offset-8px">详细释义</span>
      </div>
    </div>
    <!-- Back Face -->
    <div class="absolute inset-0 top-0 left-0 flex flex-col my-2 p-5 bg-gradient-to-b from-sky-200/20 to-slate-50 
    rounded-xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.2)] backdrop-blur-lg backface-hidden rotate-y-180">
      <div class="h-20 mb-2 flex flex-col">
        <div class="flex flex-row items-center mb-3">
          <div class="mr-2"><span class="text-2xl">prized</span></div>
          <div><i class="w-6 h-6 i-hugeicons-volume-high" /></div>
        </div>
        <div class="h-20">
          <div class="flex flex-row items-center mb-3 typography-xs-dark-300-extralight-4">
            <div class="basis-1/3">adj.</div>
            <div>珍贵的;宝贵的;</div>
          </div>
          <div class="flex flex-row items-center mb-3 typography-xs-dark-300-extralight-4">
            <div class="basis-1/3">v.</div>
            <div>珍贵的;宝贵的;</div>
          </div>
        </div>
      </div>
      <wd-divider custom-class="customer-divider">
        <span class="typography-xs-dark-300-extralight-4">托福阅读原文</span>
      </wd-divider>
      <div class="h-40 mb-2 flex items-center justify-center overflow-y-auto overflow-y-scroll">
        <div class="h-full typography-xs-dark-300-extralight-4">
          <div class="mb-2">
            <span class="text-pretty leading-5.5">The scientist kept his <label class="font-bold">prized</label> fossil
              in a lockedcase, showing it only to special visitors.</span>
          </div>
          <div class="mb-2">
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
      <div class="h-15"></div>
      <div class="flex" @click="hasFlipped = !hasFlipped">
        <div class="absolute right-0 bottom-3 flex items-center justify-center w-8 h-5 
        rounded-l-full bg-gradient-to-b from-sky-200/50 border-y border-l border-sky-600">
          <i class="i-bi-phone-flip w-4 h-4" />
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
