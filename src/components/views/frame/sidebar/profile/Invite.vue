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

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div class="h-full">
    <div class="h-1/5 flex flex-col">
      <div class="flex flex-row">
        <div class="flex-none">
          我的奖励
        </div>
        <div class="grow"/>
        <div class="flex-none typography-xs-[#333333]-extralight-4">
          查询明细
        </div>
      </div>
      <div class="mt-2 h-2/3 center flex-col rounded-lg app-bg-sub-color">
        <div class="w-full flex flex-row typography-default-sm-semibold-100-4">
          <div class="center basis-1/3">
            <label>5人</label>
          </div>
          <div class="center basis-1/3">
            <label>2人</label>
          </div>
          <div class="center basis-1/3">
            <label>14天</label>
          </div>
        </div>
        <div class="mt-2 w-full flex flex-row typography-default-sm-normal-100-4">
          <div class="center basis-1/3">
            <label>你接受好友</label>
          </div>
          <div class="center basis-1/3">
            <label>那邀请成功</label>
          </div>
          <div class="center basis-1/3">
            <label>已获免费时长</label>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-3 h-1/4 flex flex-col">
      <div class="typography-default-base-semibold-900-4">
        <div class="flex flex-row">
          <div class="">
            <label>奖励1:</label>
          </div>
          <div class="">
            <span>接受好友的邀请码 你获免费使用2天</span>
          </div>
        </div>
      </div>
      <div class="mt-3 indent-7 typography-xs-amber-900-normal-4">
        <label>可重复领取, 限时活动</label>
      </div>
      <div class="flex flex-row">
        <div class="ml-7 mr-4 mt-2 basis-4/6">
          <wd-input type="text" placeholder="请输入好友的邀请码" custom-input-class="invite-input" custom-class="invite-input-root"/>
        </div>
        <div class="grow"/>
        <div class="mt-1 basis-1/3">
          <koala-btn label="立即领取" animate-class="white-shine-badge"/>
        </div>
      </div>
    </div>
    <div class=""/>
  </div>
</template>

<style scoped lang="scss">
:deep(.invite-input-root) {
  @apply 'rounded-lg'
}
:deep(.invite-input) {
  @apply 'h-9 rounded-sm'
}
:deep(.invite-input-root::after) {
  @apply 'bg-transparent'
}
:deep(.wd-input__placeholder) {
  @apply 'px-2'
}
</style>
