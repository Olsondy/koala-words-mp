<script setup lang="ts">
import useStore from '@src/stores'
// 检查是否首次启动
const showSlash = ref(false)
const firstLaunch = uni.getStorageSync('firstLaunch')
if (!firstLaunch) {
  showSlash.value = true
  // 存储首次启动标识
  uni.setStorageSync('firstLaunch', JSON.stringify('ok'))
}

const videoUrl = ref('https://koala.techwork.cloud/assets/splash_koala-3k.mp4')
const videoReady = ref(false)
const onVideoLoaded = () => {
  videoReady.value = true
}
const onVideoEnded = () => {
  showSlash.value = false
}
const onErrorVideo = () => {
  // 没有视频也要跳转
  videoReady.value = true
  setTimeout(() => {
    showSlash.value = false
  }, 3000)
}

const store = useStore()
// update localStorage with state changes
store.$subscribe((_mutation, state) => {
  uni.setStorageSync('koala', JSON.stringify(state))
})
store.activeSidebarComponent = 'my'
// 延迟加载行为, 如果需要预加载一些功能可以使用
setTimeout(() => {
  store.delayLoading = false
  // console.log('%c storage loading successfully....', 'padding: 2px 1px; border-radius: 0 3px 3px 0; color: #fff; background: #42c02e; font-weight: bold;')
}, 2000)

onMounted(() => {
  // preloadVideo()
})
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <!-- 判断展示启动页 -->
  <view v-if="showSlash" class="h-full w-full bg-white">
    <div class="h-full w-full center" :class="{ hidden: videoReady }">
      <image
        src="https://koala.techwork.cloud/assets/koala_logo.webp" alt=""
        class="h-50 w-50 animate-zoom-in-down animate-duration-3s"
      />
    </div>
    <video
      class="poster h-full w-full" :class="[videoReady ? 'visible' : 'hidden']" :src="videoUrl" autoplay
      :controls="false" :muted="true" :enable-progress-gesture="false" object-fit="cover"
      @loadedmetadata="onVideoLoaded" @waiting="videoReady = false" @ended="onVideoEnded" @error="onErrorVideo"
    />
    <!-- <video
      v-if="showVideo" class="h-full w-full" :src="videoUrl" :controls="false" autoplay :muted="muted"
      object-fit="fill" @loadeddata="onVideoLoaded"
    /> -->
    <view class="absolute left-5 top-13 app-text-color">
      <wd-button size="small" type="info" @click="showSlash = false">
        跳过
      </wd-button>
    </view>
  </view>
  <view v-else>
    <!-- #ifdef MP-WEIXIN -->
    <wechat-login />
    <!-- #endif -->
    <Entry class="entry-class" />
  </view>
</template>

<route lang="yaml">
  layout: main
</route>

<style scoped lang="scss">
video {
  transition: opacity 0.5s ease;
}

video.visible {
  opacity: 1;
  visibility: visible;
}

video.hidden {
  opacity: 0;
  visibility: hidden;
}

.poster {
  transition: opacity 0.5s ease;
}

.poster.hidden {
  opacity: 0;
  pointer-events: none;
}
</style>
