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
    <template v-slot:default="slotProps">
      <div class="h-full app-bg-color">
            <wd-tabs v-model="tab" swipeable sticky class="tabs">
              <block v-for="item in tabs" :key="item">
                <wd-tab :title="item.tabName" custom-class="tab-container">
                  <view class="overflow-y-auto p-4" :style="{height: `750px`}">
                    <Invite v-if="item.tabId === 1"/>
                  </view>
                </wd-tab>
              </block>
            </wd-tabs>
          </div>
    </template>
  </NavbarPage>
</template>

<style scoped lang="scss">
:deep(.tab-container) {
  .wd-tab__body {
    @apply 'app-bg-color'
  }
}
:deep(.wd-tabs__nav-container) {
  .wd-tabs__line {
    @apply 'app-theme-color'
  }
}
</style>

<route lang="yaml">
  layout: main
</route>
