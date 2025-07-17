<script setup lang="ts">

const showRateInfo = ref(false)
const activeFavorite = ref(false)
const defaultFavorite = 'w-7 h-7 i-hugeicons:star text-black'
const activeFavoriteClass = ref(defaultFavorite)
const clickFavorite = () => {
  activeFavorite.value = !activeFavorite.value
  activeFavoriteClass.value = activeFavorite.value ? 'w-9 h-9 i-lets-icons:star-fill text-amber animated animated-bounce-in' : defaultFavorite
  toggleDark()
}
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
            <KoalaBtn @click="showRateInfo = false" label="我知道了" class="w-full"></KoalaBtn>
          </div>
        </div>
      </div>
    </wd-action-sheet>
    <div class="flex flex-col p-3 bg-[#f4f2ee] h-[72vh] rounded-lg">
      <div class="flex flex-row center h-[5%]">
        <div class="basis-1/3">
          <div class="flex flex-row items-center justify-center">
            <div class="basis-2/5">
              <span class="typography-base-default-normal-60-0">中频</span>
            </div>
            <div class="basis-2/5 ml-[-6px] center">
              <image src="@src/assets/images/m_frequency.png" alt="" class="h-[9px] w-full " />
            </div>
            <div class="basis-1/4 mt-[1px] center">
              <i class=" h-[18px] w-[18px] i-line-md:question-circle text-black cursor-pointer"
                @click="showRateInfo = true" />
            </div>
          </div>
        </div>
        <div class="basis-2/3 flex items-center justify-end">
          <span class="typography-sm-default-normal-60-0">学习进度: 1/2000</span>
        </div>
      </div>
      <div class="h-[90%]">
        <WordsCard class="h-full" />
      </div>
      <div class="flex flex-row h-[15%] items-center justify-center">
        <div class="basis-1/5">
          <div @click="clickFavorite"
            class="flex items-center justify-center bg-white w-14 h-14 rounded-full cursor-pointer app-theme-shadow">
            <i :class="activeFavoriteClass"></i>
          </div>
        </div>
        <div class="basis-4/5">
          <KoalaBtn sizes="h-14" class="w-full" label="TPO & 词汇真题">
            <i class="w-6 h-6 i-hugeicons-arrow-right-02 ml-3 animate-route keyframes-route"></i>
          </KoalaBtn>
        </div>
      </div>
    </div>
  </div>
</template>
