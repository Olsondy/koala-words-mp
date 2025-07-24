<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()

// update localStorage with state changes
store.$subscribe((_mutation, state) => {
  uni.setStorageSync('koala', JSON.stringify(state))
})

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

const list = ref(
  Array.from({
    length: 5,
  }).map((item, index) => {
    return {
      text: `Slide ${index + 1}`,
      id: index + 1,
    }
  }),
)
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div>
    <z-swiper grab-cursor>
      <z-swiper-item v-for="item in list" :key="item.id">
        <view class="swiper-item">
          {{ item.text }}
        </view>
      </z-swiper-item>
    </z-swiper>
  </div>
</template>

<style lang="scss" scoped>
  .swiper-item {
    width: 100%;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    user-select: none;
  }
</style>

<style lang="scss">

</style>
