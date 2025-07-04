<script setup lang="ts">
import WordsCard from './WordsCard.vue'

const showRateInfo = ref(false)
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
  <div class="h-full mx-2 mt-5">
    <wd-action-sheet v-model="showRateInfo" title="说明">
      <div class="px-5 py-2">
        <div class="flex flex-col typography-sm-gray-700-extrabold-4">
          <div class="mb-3">
            <span>根据TPO和历年托福考试(含听力/阅读/词汇真题)中该词出现的频率，以颜色区分如下:</span>
          </div>
          <div class="flex flex-col mb-5">
            <div class="mt-2 flex flex-row items-center">
              <div class="h-3 w-3 rounded-full bg-[#f7cccb] mr-2" />
              <div>高频</div>
            </div>
            <div class="mt-2 flex flex-row items-center">
              <div class="h-3 w-3 rounded-full bg-[#ccefb1] mr-2" />
              <div>中频</div>
            </div>
            <div class="mt-2 flex flex-row items-center">
              <div class="h-3 w-3 rounded-full bg-[#f3e7a4] mr-2" />
              <div>低频</div>
            </div>
          </div>
          <div class="flex items-center justify-center">
            <wd-button size="large" custom-class="button-class" @click="showRateInfo = false">我知道了</wd-button>
          </div>
        </div>
      </div>
    </wd-action-sheet>
    <div class="flex flex-col p-5 bg-[#f4f2ee] h-[70vh] rounded-lg">
      <div class="flex">
        <div class="basis-1/3">
          <div class="flex flex-row items-center justify-center">
            <div class="basis-1/3">
              <span class="typography-sm-default-light-60-0">中频</span>
            </div>
            <div class="basis-1/3 mt-1">
              <!-- <image src="@src/assets/images/m_frequency.png" alt=""/> -->
            </div>
            <div class="basis-1/3 ml-1">
              <i class=" w-4 h-4 i-hugeicons-information-circle text-gray-400 cursor-pointer"
                @click="showRateInfo = true" />
            </div>
          </div>
        </div>
        <div class="basis-2/3 flex items-center justify-end">
          <span class="typography-sm-default-light-60-0">学习进度: 1/2000</span>
        </div>
      </div>
      <div class="h-[60vh]">
        <WordsCard />
      </div>
      <div class="flex flex-row h-20 items-center justify-center">
        <div class="basis-1/3">
          <div class="flex items-center justify-center w-12 h-12 bg-white rounded-full cursor-pointer shadow-xl">
            <i class="w-6 h-6 i-hugeicons-star"></i>
          </div>
        </div>
        <div class="flex items-center justify-center basis-2/3 ml-10">
          <wd-button size="large" class="w-full" custom-class="button-class">TPO & 词汇真题
            <i class="w-6 h-6 i-hugeicons-arrow-right-02 ml-2 mb-1"></i></wd-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(.button-class) {
  background-color: #000000 !important
}

</style>
