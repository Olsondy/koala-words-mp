<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import useStore from '@src/stores'
import { useMessage, useToast } from '@/uni_modules/wot-design-uni'
// const { t } = useI18n()
const store = useStore()
// const message = useMessage()
// const toast = useToast()
const avatarUrl = ref('https://koala.techwork.cloud/0008.jpg')
// 设置头像图片
const avatarStyle = computed(() => ({
  'background-image': avatarUrl.value ? `url('${avatarUrl.value}') !important` : null,
}))

const currentUserProcess = ref('0%')
onMounted(() => {
  currentUserProcess.value = '80%'
})

const switchBook = () => {
  uni.reLaunch({
    url: '/pages/book', // 主页路径
  })
}
const toUseDuration = () => {
  router.push('/pages/duration')
  // 离开页面. 重置容器默认组件
  store.activeSidebarComponent = ''
}

const toLogin = () => {
  // login
}

// const getPhoneNumber = (e: any) => {
//   console.log('getPhoneNumber', e.detail)
//   console.log(e.detail.encryptedData) // 获取加密数据
//   console.log(e.detail.iv) // 获取加密算法的初始向量

//   const { detail: { code, encryptedData, iv, errMsg } } = e
//   if (errMsg === 'getPhoneNumber:ok') {
//     // 获取成功，做对应操作
//   }
// }
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div class="h-full">
    <div class="h-[12%] flex flex-row py-2">
      <!-- avatar -->
      <div class="center basis-2/5">
        <div :style="avatarStyle" class="avatar h-20 w-20 border border-zinc-100 rounded-full border-solid bg-cover" />
      </div>
      <div class="flex basis-2/3 flex-col items-start justify-center" @click="toLogin">
        <label class="mb-5 typography-xl-[#FFFFFF]-extrabold-4">请先登录</label>
        <div class="center flex-row">
          <div class="basis-1/3">
            <div class="h-6 w-6">
              <image src="@src/assets/images/vip.svg" alt="" class="h-6 w-6" />
            </div>
          </div>
          <div class="ml-2 basis-2/3">
            <label class="typography-xs-[#FFFFFF]-extralight-4">651651615</label>
          </div>
        </div>
      </div>
      <div class="center basis-2/6" @click="toLogin">
        <i class="i-hugeicons:arrow-right-01 h-8 w-8 text-[#333333]" />
      </div>
    </div>
    <div class="h-[88%] flex flex-col overflow-y-auto app-bg-color">
      <div p="x-3 y-4" class="h-full">
        <div class="mb-3 h-1/7 flex flex-row rounded-lg bg-white" @click="toUseDuration">
          <div class="center basis-1/4 p-3">
            <div class="h-13 w-14">
              <image src="@src/assets/images/vip0.svg" alt="" class="h-12 w-13" />
            </div>
          </div>
          <div class="w-full flex flex-col items-start justify-center">
            <div class="w-full flex flex-row">
              <div class="w-2/3 typography-lg-gray-900-extrabold-4">
                可使用时长7天
              </div>
              <div class="mr-3 w-1/3 center">
                <label class="typography-sm-[#999999]-normal-4">获取时长</label>
                <i class="i-hugeicons:arrow-right-01 w-5 app-text-color" />
              </div>
            </div>
            <div class="mt-4 w-full flex flex-row">
              <div class="w-1/2 typography-sm-[#999999]-normal-4">
                邀请好友 获免费时长
              </div>
            </div>
          </div>
        </div>
        <div class="mb-3 h-1/6 flex flex-row rounded-lg bg-white" @click="switchBook">
          <div class="center basis-1/4 p-3">
            <image src="@src/assets/images/TOEFL.png" alt="" class="h-16 w-12 rounded-md" />
          </div>
          <div class="w-full flex flex-col items-start justify-center">
            <div class="w-full flex flex-row">
              <div class="w-2/3 typography-lg-gray-900-extrabold-4">
                <label class="from-yellow-300 to-amber-500 bg-gradient-to-b bg-clip-text text-transparent">
                  V1 崭露头角
                </label>
              </div>
              <div class="mr-3 w-1/3 center">
                <label class="typography-sm-[#999999]-normal-4">更换词本</label>
                <i class="i-hugeicons:arrow-right-01 w-5" dark:app-text-color />
              </div>
            </div>
            <div class="mt-5 w-full flex flex-row">
              <!-- 进度条实现 -->
              <div class="loader w-2/3">
                <div class="loading-bar-background">
                  <div class="loading-bar" :style="{ '--percentage-value': currentUserProcess }">
                    <div class="white-bars-container">
                      <div class="white-bar" />
                      <div class="white-bar" />
                      <div class="white-bar" />
                      <div class="white-bar" />
                      <div class="white-bar" />
                      <div class="white-bar" />
                      <div class="white-bar" />
                    </div>
                  </div>
                  <div class="z-2 ml-[-12px] flex justify-end">
                    <image src="@src/assets/images/plan.svg" alt="" class="h-5 w-5" />
                  </div>
                </div>
              </div>
              <div class="w-1/3 center">
                <label class="typography-sm-[#999999]-normal-4">{{ currentUserProcess }}</label>
              </div>
            </div>
          </div>
        </div>
        <div class="mb-3 h-1/8 rounded-lg bg-white">
          // TODO
        </div>
        <div class="h-1/5 rounded-lg bg-white" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.avatar {
  background-image: $avatar-default-image;
}
.loader {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
}

.loading-text {
  color: white;
  font-size: 14pt;
  font-weight: 600;
  margin-left: 10px;
}
.dot {
  margin-left: 3px;
  animation: blink 1.5s infinite;
}

.dot:nth-child(2) {
  animation-delay: 0.3s;
}

.dot:nth-child(3) {
  animation-delay: 0.6s;
}
.loading-bar-background {
  --height: 15px;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  /* padding: 5px; */
  width: 100%;
  height: var(--height);
  background-color: #efefef
    /*change this*/
  ;
  /* box-shadow: #0c0c0c -2px 2px 4px 0px inset; */
  border-radius: calc(var(--height) / 2);
}

.loading-bar {
  position: relative;
  display: flex;
  justify-content: center;
  flex-direction: column;
  --height: 15px;
  width: 0%;
  height: var(--height);
  overflow: hidden;
  background: rgb(222, 74, 15);
  background: linear-gradient(0deg,
      rgba(230, 168, 74, 1) 0%,
      rgba(249, 199, 79, 1) 100%);
  border-radius: calc(var(--height) / 2);
  animation: loading 2s ease-out forwards;
}

.white-bars-container {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 18px;
}

.white-bar {
  background: rgb(255, 255, 255);
  background: linear-gradient(-45deg,
      rgba(255, 255, 255, 1) 0%,
      rgba(255, 255, 255, 0) 70%);
  width: 5px;
  height: 45px;
  opacity: 0.3;
  rotate: 45deg;
}

@keyframes loading {
  0% {
    width: 0;
  }
  100% {
    width: var(--percentage-value);
  }
}

@keyframes blink {

  0%,
  100% {
    opacity: 0;
  }

  50% {
    opacity: 1;
  }
}
</style>
