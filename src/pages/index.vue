<script setup lang="ts">
import ZSwiper from '@zebra-ui/swiper/components/z-swiper/z-swiper.vue'
import ZSwiperItem from '@zebra-ui/swiper/components/z-swiper-item/z-swiper-item.vue'
import { Pagination } from '@zebra-ui/swiper/modules'
import useStore from '@src/stores'

const store = useStore()
const bgUrl = ref('https://636c-cloud1-1g4oodgt0aed78ae-1371180631.tcb.qcloud.la/index_bg.webp?sign=b0cf819adee7b4f25c8d486e96980da7&t=1753460614')
// update localStorage with state changes
store.$subscribe((_mutation, state) => {
  uni.setStorageSync('koala', JSON.stringify(state))
})

// 延迟加载行为, 如果需要预加载一些功能可以使用
setTimeout(() => {
  store.delayLoading = false
  // console.log('%c storage loading successfully....', 'padding: 2px 1px; border-radius: 0 3px 3px 0; color: #fff; background: #42c02e; font-weight: bold;')
}, 2000)

// TODO 加载用户信息
// const userRes = await LoginApi.getCurrentInfo()
// let userInfo: IUser = null
// if (userRes && userRes?.success) {
//   userInfo = userRes.data
// }

const modules = ref([Pagination])
const list = ref(
  Array.from({
    length: 5,
  }).map((item, index) => {
    return {
      book: `Slide ${index + 1}`,
      bookName: `Slide ${index + 1}`,
      id: index + 1,
    }
  }),
)
const onSetTranslate = (swiper: { slides: string | any[] }, translate: any) => {
  const scaleStep = 0.2
  const zIndexMax = swiper.slides.length
  // 循环遍历每个swiper-item
  for (let i = 0; i < swiper.slides.length; i += 1) {
    const slideEl = swiper.slides[i]
    // 每个swiper-item的进度
    const slideProgress = swiper.slides[i].progress
    const absProgress = Math.abs(slideProgress)
    let modify = 1
    if (absProgress > 1) {
      modify = (absProgress - 1) * 0.3 + 1
    }
    // 计算swiper-item的样式 (这里只显示前后卡片)
    let translate = '0%'
    if (slideProgress === 0 || Math.abs(slideProgress) === 1) {
      translate = `${slideProgress * modify * 30}%`
    }
    // console.log('====================', slideProgress)
    const scale = 1 - absProgress * scaleStep
    const zIndex = zIndexMax - Math.abs(Math.round(slideProgress))
    // 最终赋值给swiper-item的样式
    slideEl.style.transform = `translateX(${translate}) scale(${scale})`
    slideEl.style.zIndex = zIndex
    if (absProgress > 3) {
      slideEl.style.opacity = 0
    }
    else {
      slideEl.style.opacity = 1
    }
  }
}

const onSetTransition = (swiper: { slides: any[] }, duration: any) => {
  swiper.slides.forEach((el) => {
    // 为每个swiper-item设置transitionDuration
    el.style.transitionDuration = `${duration}ms`
  })
}

const toContainer = () => {
  uni.navigateTo({
    url: '/pages/container', // 主页路径
  })
  // 跳转到我的菜单下
  store.activeSidebarComponent = 'my'
}
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div class="h-100vh w-full bg-cover" :style="`background-image: url('${bgUrl}')`">
    <div class="h-full center flex-col glass-panel">
      <div class="h-[20%] flex flex-col items-center justify-end">
        <label class="mb-5 typography-lg-gray-100-extrabold-5">请选择你的备考词汇</label>
        <label class="mb-5 typography-sm-[#dcdcdc]-normal-5">随时可更换词汇</label>
      </div>
      <div class="h-[70%] w-full">
        <ZSwiper
          :custom-style="{ height: '550px' }" :modules="modules" grab-cursor pagination :slides-per-view="1"
          watch-slides-progress @set-translate="onSetTranslate" @set-transition="onSetTransition"
        >
          <ZSwiperItem v-for="item in list" :key="item.id">
            <div class="h-[550px] w-full flex items-start justify-center">
              <!-- book container -->
              <div class="mt-5 h-[75%] w-[280px] flex flex-col items-center justify-start rounded-2xl bg-white pt-10">
                <div class="h-[55%] w-[60%] center flex-col bg-cover">
                  <image src="@src/assets/images/IELTS.png" alt="" class="h-[200px] w-[150px] rounded-lg" />
                </div>
                <div class="h-[18%] center">
                  <label class="typography-xs-[#999999]-normal-0">学习进度 100%</label>
                </div>
                <div class="w-[60%]">
                  <koala-btn animate-class="border-animate" label="开始学习" sizes="large" @click="toContainer" />
                </div>
              </div>
            </div>
          </ZSwiperItem>
        </ZSwiper>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
:deep(.swiper-pagination-bullet-active) {
  background-color: #ffffff;
}
.swiper-item {
  width: 100%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
</style>
