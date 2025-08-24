<script setup lang="ts">
const needCheckUserPrivacy = ref(false)
const needLogin = ref(false)
const appSssionExpire = ref(false)
const checkedColor = ref('#333333')

// 检查用户登录
const checkLogin = () => {
  console.log('========= 检查用户登录态是否过期')
  wx.checkSession({
    success() {
      console.log('====== session key not expired')
      appSssionExpire.value = true
    },
    fail() {
      console.log('====== sorry....session key not expired')
      appSssionExpire.value = false
    },
  })
  const token = uni.getStorageSync('Authorization')
  if (!appSssionExpire.value || !token) {
    // need login confirm auth
    // needLogin.value = true
  }
  else {
    // TODO 加载用户信息
    // const userRes = await LoginApi.getCurrentInfo()
    // let userInfo: IUser = null
    // if (userRes && userRes?.success) {
    //   userInfo = userRes.data
    // }
  }
}

const toLogin = () => {
  // login
}
const openTerms = () => {
  uni.reLaunch({
    url: '/pages/webview?url=https://koala.techwork.cloud/agreement/terms.html',
  })
}

onMounted(() => {
  checkLogin()
})
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <view>
    <!-- 登录弹窗 -->
    <wd-popup
      v-model="needLogin" custom-style="width:350px;height: 200px;border-radius:32rpx;"
      :close-on-click-modal="false"
    >
      <div class="h-full flex flex-col">
        <div class="h-[25%] center">
          <div class="px-5 typography-default-lg-extrabold-900-4">
            提示
          </div>
        </div>
        <div class="h-[20%] center">
          <div class="typography-base-[#999999]-normal-4">
            您的登录信息已过期，需要重新登录
          </div>
        </div>
        <div class="h-[35%] center flex-row">
          <div class="basis-2/5">
            <wd-button type="success" :disabled="!needCheckUserPrivacy" size="large" @click="toLogin">
              <i class="i-hugeicons:wechat mr-1 mt-[-4px] h-5 w-5" /><label>使用微信登录</label>
            </wd-button>
          </div>
        </div>
        <div class="h-[10%]">
          <div class="w-full center">
            <wd-checkbox v-model="needCheckUserPrivacy" :checked-color="checkedColor">
              <label class="typography-sm-[#999999]-normal-2">
                登录即表示同意 <span class="text-blue-300" @click="openTerms">《用户协议与隐私政策》</span>
              </label>
            </wd-checkbox>
          </div>
        </div>
      </div>
    </wd-popup>
  </view>
</template>
