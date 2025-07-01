<script setup lang="ts">
import useStore from '@src/stores'
import NavLink from '@src/components/views/menu/NavLink.vue'

const store = useStore()

// (event) change the active sidebar component when clicking on a NavLink
function handleActiveSidebarComponentChange(value: string) {
  console.log('test click sidebar', value)
  return store.activeSidebarComponent = value
}

const getMessageCount = computed(() => {
  // TODO
  return 99
})
</script>

<template>
  <div
    class="flex items-center transition-all duration-500 md:h-full md:w-11 xs:w-full xs:flex-row md:flex-col md:py-7 xs:pb-2"
  >
    <!-- <Logo /> -->
    <!-- main navigation -->
    <div class="grow">
      <nav aria-label="Main navigation">
        <ul class="md:block xs:flex xs:items-center xs:justify-between">
          <li @click="() => handleActiveSidebarComponentChange('dashboard')">
            <NavLink
              :title="$t('sidebar.dashboard')"
              icon="home"
              :active="store.activeSidebarComponent === 'dashboard'"
            />
          </li>
          <!-- workflow button -->
          <li @click="() => handleActiveSidebarComponentChange('workflow')">
            <NavLink
              :title="$t('sidebar.workflow')"
              icon="workflow-automation"
              :active="store.activeSidebarComponent === 'workflow'"
            />
          </li>
          <!-- contacts button -->
          <li @click="() => handleActiveSidebarComponentChange('contacts')">
            <NavLink
              :title="$t('sidebar.contacts')"
              icon="license-third-party"
              :active="store.activeSidebarComponent === 'contacts'"
            />
          </li>
          <!-- settings button small screen -->
          <li class="xs:inline md:hidden" @click="() => handleActiveSidebarComponentChange('profile')">
            <NavLink
              :title="$t('sidebar.profile')"
              icon="settings"
              :active="store.activeSidebarComponent === 'profile'"
            />
          </li>
        </ul>
      </nav>
    </div>

    <!-- secondary navigation -->
    <div>
      <nav aria-label="Extra navigation" class="md:block xs:hidden">
        <ul>
          <!-- toggle dark mode button -->
          <li>
            <NavLink
              :icon="store.settings.darkMode ? 'sun' : 'moon'"
              @click="store.settings.darkMode = !store.settings.darkMode"
            />
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>
