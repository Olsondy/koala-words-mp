<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()

onLaunch(() => {
  console.log('App Launch')

  // 平台参数
  // #ifndef MP-WEIXIN
  uni.getSystemInfo({
    success(res) {
      const platform = res.osName
      console.log('================> current platform is', platform)
      uni.setStorageSync('platform', JSON.stringify(platform))
      store.appPlatform = platform
    },
  })
  // #endif
  // #ifdef MP-WEIXIN
  const deviceInfo = uni.getDeviceInfo() as any
  console.log('================> current device', deviceInfo)
  uni.setStorageSync('platform', JSON.stringify(deviceInfo?.osName))
  store.appPlatform = deviceInfo?.osName

  // 获取小程序appid
  const accountInfo = uni.getAccountInfoSync()
  console.log('================> current appid', accountInfo.miniProgram.appId)
  store.appId = accountInfo.miniProgram.appId
  // #endif
  // 检查是否首次启动
  const firstLaunch = uni.getStorageSync('firstLaunch')
  if (!firstLaunch) {
    // 首次启动，显示开屏页
    uni.navigateTo({
      url: '/pages/splash',
    })
    // 存储首次启动标识
    uni.setStorageSync('firstLaunch', JSON.stringify('ok'))
  }
})

onShow(async () => {
  console.log('App Show, platform is', store.appPlatform)
  // 打开app获取网络状态
  uni.getNetworkType({
    success(res: any) {
      store.networkStatus = res.networkType === 'none'
    },
  })
})

onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
@import '@src/styles/base.css';
@import '@src/styles/customer.scss';
// zebra swiper样式
@import '@zebra-ui/swiper/index.scss';
@import "@zebra-ui/swiper/modules/pagination/pagination.scss";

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
