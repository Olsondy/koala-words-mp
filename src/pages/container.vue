<script setup lang="ts">
import useStore from '@src/stores'
import { useMessage } from '@/uni_modules/wot-design-uni'

const message = useMessage()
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

const onChooseAvatar = (e: any) => {
  console.log('pick avatar', e)
}
const pickNickName = (e: any) => {
  console.log('pick name', e)
}

const avatarFullUrl = ref('')
const randnumAvatar = () => {
  const minCeiled = Math.ceil(0)
  const maxFloored = Math.floor(15)
  const fileName = Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled)
  const staticDomain = import.meta.env.VITE_STORATE_URL
  avatarFullUrl.value = `${staticDomain}/assets/avatars/avatar_${fileName}.webp`
  // console.log('avatarFullUrl.value', avatarFullUrl.value)
}

const showAuth = ref(false)
const appSssionExpire = ref(false)

const checkUser = () => {
  console.log('========= 检查用户登录态是否过期')
  // #ifdef MP-WEIXIN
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
  // #endif
  const token = uni.getStorageSync('Authorization')
  if (!appSssionExpire.value || !token) {
    // need login confirm auth
    message
      .show({
        title: '登录已失效,申请获取以下权限',
        msg: '获得你的公开信息(昵称、头像)',
        confirmButtonText: '授权微信登录',
        confirmButtonProps: {
          type: 'success',
        },
        closeOnClickModal: false,
      })
      .then(() => {
        // store.login().then(() =>{

        // })

        // 加载随机头像
        randnumAvatar()
        showAuth.value = true
      })
      .catch(() => {

      })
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

onMounted(() => {
  checkUser()
})
</script>

<template>
  <wd-message-box />
  <wd-popup
    v-model="showAuth" position="bottom" custom-style="height: 350px;border-radius:32rpx;"
    :close-on-click-modal="false" closable @close="checkUser"
  >
    <div class="h-full flex flex-col">
      // #ifdef MP-WEIXIN
      <div class="h-[15%] flex items-center">
        <div class="px-5 typography-default-base-extrabold-900-4">
          获取您的昵称、头像
        </div>
      </div>
      <div class="h-[15%] center">
        <div class="typography-xs-[#999999]-normal-4">
          用户头像、昵称，主要用于向用户提供具有辨识度的用户中心界面
        </div>
      </div>
      <div class="h-[25%] center">
        <wd-button custom-class="avatar-choose" size="small" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
          <image :src="avatarFullUrl" class="h-20 w-20 border border-zinc-100 rounded-full border-solid bg-cover" />
        </wd-button>
        <div
          class="relative left-[-25px] top-[30px] h-8 w-8 flex items-center justify-center rounded-full bg-white opacity-90"
        >
          <i class="i-hugeicons:pencil-edit-02 h-5 w-5" />
        </div>
      </div>
      <div class="h-[15%] center flex-row">
        <div class="basis-1/7 typography-sm-[#999999]-normal-4">
          昵称
        </div>
        <div class="basis-2/5">
          <wd-input type="nickname" placeholder="使用微信昵称" custom-input-class="nickname-input" @blur="pickNickName" />
        </div>
      </div>
      // #endif
      <div class="h-[15%] w-100 center">
        <div class="basis-1/3">
          <koala-btn label="保存" />
        </div>
      </div>
    </div>
  </wd-popup>
  <Entry class="entry-class" />
</template>

<route lang="yaml">
  layout: main
</route>

<style scoped lang="scss">
:deep(.avatar-choose) {
  @apply 'bg-transparent! h-20! w-20! rounded-full!'
}

:deep(.nickname-input) {
  @apply 'border-1! '
}
</style>
