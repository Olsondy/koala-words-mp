<script setup lang="ts">
const videoUrl = ref('https://koala.techwork.cloud/splash_koala_compressed.mp4')

const videoPlayer = ref()
const videoReady = ref(false)
const onVideoLoaded = () => {
  setTimeout(() => {
    videoReady.value = true
  }, 3000)
}
const onVideoEnded = () => {
  uni.navigateTo({
    url: '/pages/index', // 主页路径
  })
}
const onErrorVideo = () => {
  // 没有视频也要跳转
  setTimeout(() => {
    uni.navigateTo({
      url: '/pages/index', // 主页路径
    })
  }, 2000)
}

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
  <view class="h-full w-full bg-white">
    <div :class="{ hidden: videoReady }" class="poster absolute left-0 top-0 h-full w-full center">
      <image
        src="@src/assets/images/logo.png" alt=""
        class="h-50 w-50 animate-zoom-in-down animate-duration-2s rounded-full"
      />
    </div>
    <video
      ref="videoPlayer" class="h-full w-full" :class="[videoReady ? 'visible' : 'hidden']" :src="videoUrl" autoplay
      :controls="false" :muted="true" object-fit="fill" @loadedmetadata="onVideoLoaded" @ended="onVideoEnded" @error="onErrorVideo"
    />
    <!-- <video
      v-if="showVideo" class="h-full w-full" :src="videoUrl" :controls="false" autoplay :muted="muted"
      object-fit="fill" @loadeddata="onVideoLoaded"
    /> -->
  </view>
</template>

<style scoped lang="scss">
.poster, video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background-size: cover;
  background-position: center;
}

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
