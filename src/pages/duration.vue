<script setup lang="ts">
import useStore from '@src/stores'

const store = useStore()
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

// IOS设备不需要显示购买
const platformOs = store.appPlatform
if (platformOs === 'ios') {
  tabs.value.splice(1, 1)
}
const back = () => {
  router.back()
  store.activeSidebarComponent = 'my'
}
</script>

<template>
  <NavbarPage has-navbar navbar-title="获取时长" has-left-arrow :left-click="back">
    <template #default="slotProps">
      <div class="h-full app-bg-color">
        <wd-tabs v-model="tab" swipeable sticky class="tabs">
          <block v-for="item in tabs" :key="item">
            <wd-tab :title="item.tabName" custom-class="tab-container">
              <view class="overflow-y-auto p-4" :style="{ height: `750px` }">
                <Invite v-if="item.tabId === 1" />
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
