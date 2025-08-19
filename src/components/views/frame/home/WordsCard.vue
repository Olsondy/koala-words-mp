<script setup lang="ts">
const hasFlipped = ref(false)
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div
    class="card relative h-full perspective-1000 perspective-origin-center cursor-pointer transition-transform duration-700"
    :class="[hasFlipped && 'rotate-y-180']"
  >
    <!-- front Face -->
    <div
      class="backface-hidden absolute inset-0 left-0 top-0 my-2 flex flex-col items-center rounded-xl from-sky-200/20 to-slate-50 bg-gradient-to-b app-default-shadow backdrop-blur-lg"
    >
      <div class="flex basis-3/4 flex-col items-center justify-center">
        <span class="text-[40px] dark:text-black">abandon</span>
        <div
          class="mt-5 h-14 w-14 flex cursor-pointer items-center justify-center rounded-full bg-white app-default-shadow"
        >
          <i class="i-hugeicons-volume-high h-7 w-7 dark:text-black" />
        </div>
      </div>
      <div class="basis-1/4" @click="hasFlipped = !hasFlipped">
        <span class="text-lg underline underline-offset-8px dark:text-black">详细释义</span>
      </div>
    </div>
    <!-- Back Face -->
    <div
      class="backface-hidden absolute inset-0 left-0 top-0 my-2 flex flex-col rotate-y-180 rounded-xl from-sky-200/20 to-slate-50 bg-gradient-to-b p-4 app-default-shadow backdrop-blur-lg"
    >
      <div class="mb-2 h-[20%] flex flex-col">
        <div class="mb-3 flex flex-row items-center">
          <div class="mr-4">
            <span class="text-2xl dark:text-black">abandon</span>
          </div>
          <div><i class="i-hugeicons-volume-high h-6 w-6 text-gray-5" /></div>
        </div>
        <div class="h-[20%]">
          <div class="mb-3 flex flex-row items-center typography-xs-dark-300-normal-4">
            <div class="basis-1/7">
              adj.
            </div>
            <div />
          </div>
          <div class="mb-3 flex flex-row items-center typography-xs-dark-300-normal-4">
            <div class="basis-1/7">
              v.
            </div>
            <div />
          </div>
        </div>
      </div>
      <wd-divider custom-class="customer-divider">
        <span class="typography-xs-dark-300-extralight-4">托福阅读原文</span>
      </wd-divider>
      <div class="h-[45%] flex items-center justify-center overflow-y-auto overflow-y-scroll">
        <div class="h-full">
          <div class="mb-2 typography-xs-dark-300-normal-4">
            <span class="text-pretty leading-5.5">The researchers decided to <label class="font-bold">abandon</label>
              their initial hypothesis after the
              new data contradicted their predictions.</span>
          </div>
          <div class="mb-2 typography-xs-gray-500-light-4">
            <span class="text-pretty leading-5.5">研究人员在新数据与他们的预测相矛盾后，决定放弃最初的假设。</span>
          </div>
        </div>
      </div>
      <wd-divider custom-class="customer-divider">
        <span class="typography-xs-dark-300-extralight-4">相关词汇</span>
      </wd-divider>
      <div class="h-[15%]" />
      <div class="flex" @click="hasFlipped = !hasFlipped">
        <div
          class="absolute bottom-3 right-0 h-5 w-8 flex items-center justify-center border-y border-l border-sky-600 rounded-l-full from-sky-200/50 bg-gradient-to-b"
        >
          <i class="i-bi-phone-flip h-4 w-4 dark:text-black" />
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
