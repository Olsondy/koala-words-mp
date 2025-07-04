<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import useStore from '@src/stores'

import FavoriteList from '@src/components/views/frame/sidebar/favorite/FavoriteList.vue'
import Dashboard from '@/components/views/frame/home/Dashboard.vue'
import MySelf from '@src/components/views/frame/sidebar/profile/MySelf.vue'

const { t } = useI18n()
const store = useStore()

// the selected sidebar component (e.g message/notifications/settings)
const activeSidebarName = computed((): any => {
  if (store.activeSidebarComponent === 'dashboard') {
    return t('sidebar.dashboard')
  }
  else if (store.activeSidebarComponent === 'favorite') {
    return t('sidebar.contacts')
  }
  else if (store.activeSidebarComponent === 'my') {
    return t('sidebar.profile')
  }
  return null
})
</script>

<template>
  <aside class="bg-white h-full flex flex-col overflow-visible transition-all duration-500 md:w-full xs:w-full md:p-0">
    <Dashboard v-if="store.activeSidebarComponent === 'dashboard'" :navbar-title="activeSidebarName" />
    <FavoriteList v-if="store.activeSidebarComponent === 'favorite'" :navbar-title="activeSidebarName" />
    <MySelf v-if="store.activeSidebarComponent === 'my'" :navbar-title="activeSidebarName" />
  </aside>
</template>
