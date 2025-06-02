<script setup lang='ts'>
import { ref } from 'vue'
import { formatTimestamp } from '@/utils/dateUtil'
import NoticeApi, { type Notice } from '@/api/NoticeApi'

const props = defineProps<{
  navbarTitle?: string
}>()

const navbarTitle = ref<string>('')

const backPage = () => {
  uni.navigateBack()
}

const notice = ref<Notice | null>()

onLoad(async (options: any) => {
  navbarTitle.value = options.navbarTitle
  const res = await NoticeApi.getNoticeById(options.id)
  notice.value = res.data
})
</script>

<template>
  <UiNavbarPage :left-click="backPage" has-navbar has-left-arrow relative flex flex-col :navbar-title="notice ? notice.title : '加载中...'" >
    <wd-skeleton
      v-if="notice === null || notice === undefined"
      class="py-4"
      animation="gradient"
      theme="paragraph"
    />
    <view v-else>
      <view class="my-4 flex items-center justify-center">
        <span class="text-align-center text-lg text-black font-bold">{{ notice.title }}</span>
      </view>

      <!-- 3. 公告发布人及发布时间 -->
      <div class="my-4 flex items-center justify-center text-sm text-gray">
        <p class="mx-2">
          {{ notice.creatorName }}
        </p>
        <p>{{ formatTimestamp(notice.createTime) }}</p>
      </div>

      <!-- 4. 公告内容（后台返回的完整HTML） -->
      <div class="mx-4 my-4" v-html="notice.content"/>
    </view>
  </UiNavbarPage>
</template>

<style scoped lang='scss'>
</style>
