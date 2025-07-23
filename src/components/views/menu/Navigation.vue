<script setup lang="ts">
import useStore from '@src/stores'
import NavLink from '@src/components/views/menu/NavLink.vue'

const store = useStore()

// (event) change the active sidebar component when clicking on a NavLink
function handleActiveSidebarComponentChange(value: string) {
  console.log('test click sidebar', value)
  return store.activeSidebarComponent = value
}
const navBarHeight = ref(40) // navbar的高度，单位px
const statusBarHeight = ref(50)
const menuBarWidth = ref(0)
onMounted(() => {
  // #ifdef MP-WEIXIN
  statusBarHeight.value = uni.getWindowInfo().statusBarHeight ?? 0
  const { top, height, width } = uni.getMenuButtonBoundingClientRect()
  // 判断胶囊按钮信息是否成功获取
  if (top && top !== 0 && height && height !== 0 && width && width !== 0) {
    // 获取成功进行计算
    navBarHeight.value = (top - statusBarHeight.value) * 2 + height
    menuBarWidth.value = width
  }
  else {
    // 获取失败使用默认的高度
    navBarHeight.value = store.appPlatform === 'android' ? 48 : 40
  }
  // #endif
})
</script>

<template>
  <div
    class="center leading-3 transition-all duration-500 md:h-full md:w-11 xs:w-full xs:flex-row md:flex-col md:py-7"
    :style="`height: ${navBarHeight}px;margin-top: ${statusBarHeight}px;`"
  >
    <!-- <Logo /> -->
    <!-- main navigation -->
    <div class="grow">
      <nav aria-label="Main navigation">
        <ul class="md:block xs:flex xs:items-center xs:justify-evenly" :style="`margin-right:${menuBarWidth}px`">
          <li @click="() => handleActiveSidebarComponentChange('favorite')">
            <NavLink :title="$t('sidebar.favorite')" :active="store.activeSidebarComponent === 'favorite'" />
          </li>
          <li @click="() => handleActiveSidebarComponentChange('dashboard')">
            <NavLink :title="$t('sidebar.dashboard')" :active="store.activeSidebarComponent === 'dashboard'" />
          </li>
          <!-- settings button small screen -->
          <li class="xs:inline md:hidden" @click="() => handleActiveSidebarComponentChange('my')">
            <NavLink :title="$t('sidebar.profile')" :active="store.activeSidebarComponent === 'my'" />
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
