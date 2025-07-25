<script setup lang="ts">
const tab = ref<number>(0)
const tabs = ref([
  {
    tabId: 1,
    tabName: '邀请好友',
  },
  {
    tabId: 2,
    tabName: '购买时长',
  },
])
const back = () => {
  router.back()
}
</script>

<template>
  <NavbarPage has-navbar navbar-title="" has-left-arrow :left-click="back">
    <div class="h-full app-bg-color">
      <wd-tabs v-model="tab" swipeable sticky>
        <block v-for="item in tabs" :key="item">
          <wd-tab :title="item.tabName" custom-class="tab-container">
            <view class="h-full">
              内容{{ item }}
            </view>
          </wd-tab>
        </block>
      </wd-tabs>
    </div>
  </NavbarPage>
</template>

<style scoped lang="scss">
:deep(.tab-container) {
  .wd-tab__body {
    @apply 'app-bg-color'
  }
}
</style>

<route lang="yaml">
  layout: main
</route>
