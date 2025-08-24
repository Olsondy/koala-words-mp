<script setup lang="ts">
const props = defineProps(['modelValue'])
const emits = defineEmits(['update:modelValue'])

const needAuthorization = ref(false)
const privacyContractName = ref('')
const openPrivacy = () => {
  wx.openPrivacyContract({
    success: () => { },
    fail: () => { },
    complete: () => { },
  })
}
const showAuth = ref(false)
// 同意小程序隐私
const handleAgree = (res: any) => {
  console.log(res)
  if (res && res.errMsg === 'agreePrivacyAuthorization:ok') {
    showAuth.value = false
    needAuthorization.value = false
  }
}

// 生成随机头像
const avatarFullUrl = ref('')
const randnumAvatar = () => {
  const minCeiled = Math.ceil(0)
  const maxFloored = Math.floor(15)
  const fileName = Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled)
  const staticDomain = import.meta.env.VITE_STORATE_URL
  avatarFullUrl.value = `${staticDomain}/assets/avatars/avatar_${fileName}.webp`
  // console.log('avatarFullUrl.value', avatarFullUrl.value)
}
const showUserInfo = ref(false)
const onChooseAvatar = (e: any) => {
  console.log('pick avatar', e)
}
const nickName = ref('')
const pickNickName = (e: any) => {
  nickName.value = e.value
}

watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    showUserInfo.value = newVal
    randnumAvatar()
  }
})

onMounted(() => {
  wx.getPrivacySetting({
    success: (res) => {
      // console.log(res) // 返回结果为: res = { needAuthorization: true/false, privacyContractName: '《xxx隐私保护指引》' }
      needAuthorization.value = res.needAuthorization
      privacyContractName.value = res.privacyContractName
    },
    fail: () => { },
    complete: () => { },
  })
  wx.onNeedPrivacyAuthorization(() => {
    // 需要用户同意隐私授权时
    showAuth.value = true
  })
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
    <!-- 用户信息填写 -->
    <wd-action-sheet
      v-model="showUserInfo" title="设置您的头像、昵称"
      @close="() => {
        emits('update:modelValue', showUserInfo = false)
      }"
    >
      <div class="h-full flex flex-col">
        <div class="mb-3 h-[35%]">
          <div class="w-full center">
            <wd-button
              custom-class="avatar-choose" size="small" open-type="chooseAvatar"
              @chooseavatar="onChooseAvatar"
            >
              <image :src="avatarFullUrl" class="h-20 w-20 border border-zinc-100 rounded-full border-solid bg-cover" />
            </wd-button>
          </div>
        </div>
        <div class="mb-3 h-[20%] center flex-row">
          <div class="basis-1/7 typography-sm-[#999999]-normal-4">
            昵称
          </div>
          <div class="basis-2/5">
            <wd-input
              v-if="needAuthorization" placeholder="输入昵称" custom-input-class="nickname-input"
              @input="pickNickName"
            />
            <wd-input
              v-else type="nickname" placeholder="输入昵称或使用微信昵称" custom-input-class="nickname-input"
              @input="pickNickName"
            />
          </div>
        </div>
        <div class="h-[20%] w-100 center">
          <div class="basis-1/3">
            <koala-btn label="保存" :disabled="nickName === '' ? true : false" />
          </div>
        </div>
      </div>
    </wd-action-sheet>
    <!-- 授权弹窗 -->
    <wd-popup
      v-model="showAuth" custom-style="width:350px;height: 200px; border-radius:32rpx; z-index:9999"
      :close-on-click-modal="false"
    >
      <div class="h-full flex flex-col px-4">
        <div class="my-2 h-[25%] flex items-center">
          <div class="px-2 typography-default-base-extrabold-900-4">
            用户隐私保护提示
          </div>
        </div>
        <div class="mb-4 h-[35%] center">
          <div class="px-2 typography-xs-[#999999]-normal-6">
            在你使用 Koala Words 服务之前，请仔细阅读 <span class="text-blue-300" @click="openPrivacy">
              {{ privacyContractName }}</span>如您同意该指引，请点击“同意”开始使用本小程序。
          </div>
        </div>
        <div class="h-[35%]">
          <div class="flex flex-row">
            <div class="center basis-1/2">
              <wd-button type="info" @click="showAuth = false">
                拒绝
              </wd-button>
            </div>
            <div class="center basis-1/2">
              <wd-button
                open-type="agreePrivacyAuthorization" type="success" custom-class="agree-btn"
                @agreeprivacyauthorization="handleAgree"
              >
                同意
              </wd-button>
            </div>
          </div>
        </div>
      </div>
    </wd-popup>
  </view>
</template>

<style scoped lang="scss">
:deep(.agree-btn) {
  @apply 'app-btn-color'
}

:deep(.avatar-choose) {
  @apply 'bg-transparent! h-20! w-20! rounded-full!'
}
</style>
