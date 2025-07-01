<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()

onLaunch(() => {
  console.log('App Launch')

  // 平台参数
  uni.getSystemInfo({
    success(res) {
      const platform = res.osName
      console.log('================> current platform is', platform)
      uni.setStorageSync('platform', JSON.stringify(platform))
      store.appPlatform = platform
    },
  })
})

onShow(async () => {
  console.log('App Show, platform is', store.appPlatform)
  // 打开app获取网络状态
  uni.getNetworkType({
    success(res: any) {
      store.networkStatus = res.networkType === 'none'
    },
  })

  // #ifdef MP-WEIXIN
  wx.getPrivacySetting({
    success: (res) => {
      console.log('----------------> policy', res.needAuthorization)
      if (res.needAuthorization) {
        wx.requirePrivacyAuthorize({
          success: (res) => {
            console.log('用户同意授权')
            console.log(res)
          },
          fail: () => {
            console.log('用户拒绝授权')
            wx.exitMiniProgram()
          },
        })
      }
    },
  })
  // #endif
})

onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
@import '@src/styles/base.css';
@import '@src/styles/customer.scss';

uni-page,
uni-page-body {
  -webkit-user-select: text;
  user-select: text;
  height: 100%;
  width: 100%;
}

uni-page-head {
  display: none;
}

::-webkit-scrollbar {
  width: 0;
  height: 0;
}
</style>
