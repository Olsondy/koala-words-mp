<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()
const avatarUrl = ref('https://koala.techwork.cloud/assets/avatars/avatar_8.webp')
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
const showEditProfile = ref(false)
const toEditProfile = () => {
  // #ifdef MP-WEIXIN
  showEditProfile.value = true
  // #endif
}
const openGroupQRCode = ref(false)
const toContact = (detail: any) => {
  console.log('to contact', detail)
}
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  // #ifdef MP-WEIXIN
  <wechat-edit-profile v-model="showEditProfile" />
  // #endif
  <div class="h-full">
    <div class="h-[12%] flex flex-row py-2" @click="toEditProfile">
      <!-- avatar -->
      <div class="center basis-2/5">
        <div :style="avatarStyle" class="avatar h-20 w-20 border border-zinc-100 rounded-full border-solid bg-cover" />
      </div>
      <div class="flex basis-2/3 flex-col items-start justify-center">
        <label class="mb-5 typography-lg-[#FFFFFF]-extrabold-4">微信用户</label>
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
      <div class="center basis-2/6">
        <i class="i-hugeicons:arrow-right-01 h-8 w-8 app-text-sub-color" />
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
                可使用时长0天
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
        <div class="mb-3 h-1/8 rounded-lg bg-white" @click="openGroupQRCode = true">
          <div class="h-full w-full flex flex-row">
            <div class="w-2/5 flex items-center px-4">
              <label class="typography-lg-[#333333]-extrabold-0">学习秘籍</label>
            </div>
            <div class="w-full flex flex-col items-start justify-center">
              <div class="w-full flex flex-row">
                <div class="w-5/6 flex items-center justify-end">
                  <label class="typography-sm-[#999999]-normal-4">词汇加口语，让你备考效率翻倍</label>
                </div>
                <div class="w-1/6 flex items-center">
                  <i class="i-hugeicons:arrow-right-01 w-5" ml-1 dark:app-text-color />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="h-1/5 rounded-lg bg-white">
          <div class="h-full flex flex-col px-4 py-8">
            <div class="h-1/4 typography-lg-[#333333]-extrabold-0">
              其他服务
            </div>
            <div class="flex justify-between">
              <div class="center flex-col" @click="openGroupQRCode = true">
                <div class="mb-2 h-6 w-6">
                  <image src="@src/assets/images/wechat.svg" alt="" class="h-6 w-6" />
                </div>
                <label class="typography-xs-[#333333]-normal-4">添加备考群</label>
              </div>
              <view>
                <button class="reset-btn" open-type="contact" @contact="toContact">
                  <div class="center flex-col">
                    <div class="mb-2 h-6 w-6">
                      <image src="@src/assets/images/customer_service.svg" alt="" class="h-6 w-6" />
                    </div>
                    <label class="typography-xs-[#333333]-normal-4">联系客服</label>
                  </div>
                </button>
              </view>
              <div class="center flex-col">
                <div class="mb-2 h-6 w-6">
                  <image src="@src/assets/images/post.svg" alt="" class="h-6 w-6" />
                </div>
                <label class="typography-xs-[#333333]-normal-4">官方公告</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <wd-popup v-model="openGroupQRCode" custom-style="height:300px; width:300px;border-radius:32rpx;">
      <div class="h-full center px-5">
        <!-- #ifdef MP-WEIXIN || MP-TOUTIAO -->
        <image src="https://koala.techwork.cloud/assets/group-QRcode.webp" show-menu-by-longpress />
        <!-- #endif -->
      </div>
    </wd-popup>
  </div>
</template>

<style scoped lang="scss">
:deep(.contact-btn) {
  @apply 'hidden'
}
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
