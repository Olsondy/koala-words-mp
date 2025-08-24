<script setup lang="ts">
const showRateInfo = ref(false)

const activeFavorite = ref(false)
const defaultFavorite = 'w-7 h-7 i-hugeicons:star text-black'
const activeFavoriteClass = ref(defaultFavorite)
const clickFavorite = () => {
  activeFavorite.value = !activeFavorite.value
  activeFavoriteClass.value = activeFavorite.value ? 'w-9 h-9 i-lets-icons:star-fill app-active-color animate-bounce-in' : defaultFavorite
  toggleDark()
}

const toQuestion = () => {
  router.push(`/pages/question?type=word`)
}
const showLoadingLogo = ref(true)
onMounted(() => {
  setTimeout(() => {
    showLoadingLogo.value = false
  }, 3000)
})
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div m="x-3 t-4">
    <wd-popup v-model="showRateInfo" position="bottom" custom-style="border-radius:15px 15px 0 0;" closable>
      <div class="m-4">
        <label for="说明" class="typography-default-lg-normal-900-0">说明</label>
      </div>
      <div class="p-5">
        <div class="flex flex-col typography-sm-gray-700-extrabold-4">
          <div class="mb-3">
            <span>根据TPO和历年托福考试(含听力/阅读/词汇真题)中该词出现的频率，以颜色区分如下:</span>
          </div>
          <div class="mb-5 flex flex-col">
            <div class="mt-2 flex flex-row items-center">
              <div class="mr-2 h-3 w-3 rounded-full bg-[#f7cccb]" />
              <div>
                高频
              </div>
              <div class="ml-2 center">
                <image src="@src/assets/images/h_frequency.png" alt="" class="h-2 w-9" />
              </div>
            </div>
            <div class="mt-2 flex flex-row items-center">
              <div class="mr-2 h-3 w-3 rounded-full bg-[#ccefb1]" />
              <div>中频</div>
              <div class="ml-2 center">
                <image src="@src/assets/images/m_frequency.png" alt="" class="h-2 w-9" />
              </div>
            </div>
            <div class="mt-2 flex flex-row items-center">
              <div class="mr-2 h-3 w-3 rounded-full bg-[#f3e7a4]" />
              <div>低频</div>
              <div class="ml-2 center">
                <image src="@src/assets/images/l_frequency.png" alt="" class="h-2 w-9" />
              </div>
            </div>
          </div>
          <div class="flex items-center justify-center">
            <koala-btn label="我知道了" class="w-full" @click="showRateInfo = false" />
          </div>
        </div>
      </div>
    </wd-popup>
    <div v-if="showLoadingLogo" class="h-[75vh] center">
      <image
        src="https://koala.techwork.cloud/assets/koala_logo.webp" alt=""
        class="h-50 w-50 animate-zoom-in-down animate-duration-2.5s"
      />
    </div>
    <div v-else class="h-[75vh] flex flex-col animate-flip-in-y animate-duration-1s rounded-lg app-bg-color p-3">
      <div class="h-[5%] center flex flex-row">
        <div class="basis-1/3">
          <div class="flex flex-row items-center justify-center">
            <div class="basis-2/5">
              <span class="typography-default-base-normal-60-0">中频</span>
            </div>
            <div class="ml-[-6px] center basis-2/5">
              <image src="@src/assets/images/m_frequency.png" alt="" class="h-[9px] w-full" />
            </div>
            <div class="mt-[1px] center basis-1/4">
              <i
                class="i-line-md:question-circle h-[18px] w-[18px] cursor-pointer text-black"
                @click="showRateInfo = true"
              />
            </div>
          </div>
        </div>
        <div class="flex basis-2/3 items-center justify-end">
          <span class="typography-default-sm-normal-60-0">学习进度: 1/2000</span>
        </div>
      </div>
      <div class="h-[90%]">
        <WordsCard class="h-full" />
      </div>
      <div class="h-[15%] flex flex-row items-center justify-center">
        <div class="basis-1/5">
          <div
            class="h-14 w-14 flex cursor-pointer items-center justify-center rounded-full bg-white app-default-shadow"
            @click="clickFavorite"
          >
            <i :class="activeFavoriteClass" />
          </div>
        </div>
        <div class="basis-4/5">
          <koala-btn animate-class="white-shine-badge" sizes="large" label="TPO & 词汇真题" @click="toQuestion">
            <i class="i-hugeicons-arrow-right-02 ml-3 h-8 w-8" />
          </koala-btn>
        </div>
      </div>
    </div>
  </div>
</template>
