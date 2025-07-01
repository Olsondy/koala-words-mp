<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import useStore from '@src/stores'
import { useMessage, useToast } from '@/uni_modules/wot-design-uni'

const { t } = useI18n()
const store = useStore()
const message = useMessage()
const toast = useToast()


</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <wd-message-box />
  <wd-toast />
</template>

<style scoped>
:deep(.wd-cell-group), :deep(.wd-cell-group__body), :deep(.wd-cell) {
  background: none !important;
}
</style>
