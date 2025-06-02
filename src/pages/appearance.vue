<script setup lang="ts">
import { getCurrentInstance, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import useStore from '@src/store'
import { useMessage } from '@/uni_modules/wot-design-uni'

const { t } = useI18n()
const store = useStore()
const message = useMessage()

const { proxy } = getCurrentInstance() as any

const showChooseLanguage = ref<boolean>(false)

// 动态更新语言标识
const languageList = computed(() => {
  return store.languageList.map((language) => {
    return { ...language, color: store.appLocale === language.value ? '#4D80F0' : ' #000000' }
  })
})

const selectLanguage = (select: any) => {
  if (select && select.item?.value) {
    message
      .confirm({
        title: t('profile.appearance.languageConfirmTitle'),
        msg: t('profile.appearance.languageConfirmMsg', [select.item?.name]),
      }).then(() => {
        proxy.$i18n.locale = select.item.value
        uni.setStorageSync('oa_locale', select.item.value)
        // 更新到缓存
        store.appLocale = select.item.value
        store.$subscribe((_mutation, state) => {
          uni.setStorageSync('oa', JSON.stringify(state))
        })
      })
      .catch(() => {
      })
  }
}

const backPage = () => {
  uni.navigateBack()
}
</script>

<template>
  <wd-message-box />
  <UiNavbarPage has-navbar has-left-arrow :navbar-title="$t('profile.appearance.title')" :left-click="backPage" >
    <div class="scrollbar-hidden h-full w-full overflow-x-visible overflow-y-scroll scroll-smooth px-2">
      <div class="flex flex-col items-center justify-center">
        <div class="md:w-40% xs:w-full">
          <wd-cell-group>
            <wd-cell :title="$t('profile.appearance.languageConfirmTitle')" is-link @click="showChooseLanguage = true"/>
          </wd-cell-group>
        </div>
      </div>
      <wd-action-sheet
        v-model="showChooseLanguage" :title="$t('profile.appearance.language')"
        :actions="languageList" @close="showChooseLanguage = false"
        @select="selectLanguage"
      />
    </div>
  </UiNavbarPage>
</template>

<route lang="json">
{}
</route>
