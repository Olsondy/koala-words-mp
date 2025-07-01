<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()

// update localStorage with state changes
store.$subscribe((_mutation, state) => {
  uni.setStorageSync('koala', JSON.stringify(state))
})

// the window height
const windowHeight = ref(uni.getWindowInfo().windowHeight)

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
</script>

<template>
  <ViewsFrameEntry />
</template>

<route lang="json">
{
  "layout": "main"
}
</route>
