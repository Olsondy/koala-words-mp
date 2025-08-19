<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import useStore from '@src/stores'

const props = defineProps<{
  height?: string
}>()
// const { t } = useI18n()
const store = useStore()

// the selected sidebar component (e.g message/notifications/settings)
// const activeSidebarName = computed((): any => {
//   if (store.activeSidebarComponent === 'dashboard') {
//     return t('sidebar.dashboard')
//   }
//   else if (store.activeSidebarComponent === 'favorite') {
//     return t('sidebar.contacts')
//   }
//   else if (store.activeSidebarComponent === 'my') {
//     return t('sidebar.profile')
//   }
//   return null
// })
</script>

<template>
  <div class="flex flex-col">
    <Dashboard v-if="store.activeSidebarComponent === 'dashboard'" :style="{ height: props.height }" />
    <FavoriteList v-if="store.activeSidebarComponent === 'favorite'" :style="{ height: props.height }" />
    <MySelf v-if="store.activeSidebarComponent === 'my'" :style="{ height: props.height }" />
  </div>
</template>
