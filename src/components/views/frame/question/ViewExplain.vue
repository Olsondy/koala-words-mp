<script setup lang="ts">
const props = defineProps<{
  type?: string
}>()

const explainHeaderHeight = ref(0)
const instance = getCurrentInstance()
onMounted(() => {
  const explainHeader = uni.createSelectorQuery().in(instance).select('.explain-header')
  explainHeader.boundingClientRect((data: any) => {
    // console.log('================== header data', data)
    if (data?.height) {
      explainHeaderHeight.value = data.height
    }
  }).exec()
})

const toggleExplain = inject('toggleExplain') as () => void
const toMoreExplain = () => {
  router.push('/pages/more')
  if (toggleExplain) {
    toggleExplain()
  }
}

const answerOptions = ref([
  {
    id: '1',
    name: '(A)',
    word: 'occupy',
    translate: '占据',
  },
  {
    id: '2',
    name: '(B)',
    word: 'desert',
    translate: '遗弃',
  },
  {
    id: '3',
    name: '(C)',
    word: 'rebuild',
    translate: '重建',
  },
  {
    id: '4',
    name: '(D)',
    word: 'The reaction can be easily reversed.The reaction can be easily reversed.The reaction can be easily reversed.',
    translate: '反应可以轻易逆转。',
  },
])
const favoritedWords = ref<string []>([])
const toggleFavoriteOption = (id: string) => {
  const index = favoritedWords.value.indexOf(id)
  if (index === -1) {
    // 如果不存在，则添加
    favoritedWords.value.push(id)
  }
  else {
    // 如果存在，则移除
    favoritedWords.value.splice(index, 1)
  }
}
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <!-- explain -->
  <div class="h-full flex flex-col">
    <div class="h-[80%] flex flex-col overflow-y-scroll">
      <div m="t-2 b-2" class="basis-1/5 text-pretty typography-default-sm-normal-90-6">
        Many ancient civilizations had to abandon their settlements due to climate change, leaving behind artifacts that
        archaeologists now study.
      </div>
      <div class="mb-2 basis-1/5 text-pretty typography-default-sm-normal-90-6">
        许多古代文明因气候变化不得不放弃他们的定居点，留下了现在考古学家研究的文物。
      </div>
      <div class="mb-2 basis-1/5 text-pretty text-sm app-text-active-color leading-6">
        Which of the following could best replace 'abandon' in this sentence?
      </div>
      <div class="mb-5 basis-1/5 text-pretty text-sm app-text-active-color leading-4">
        以下哪一项最能替换句中的“abandon”?
      </div>
      <!-- answer option -->
      <div class="basis-3/4 typography-default-sm-normal-90-4">
        <div v-for="option in answerOptions" :key="option.id" class="mb-3 h-15 center rounded-xl bg-white">
          <div class="w-full flex flex-row" p="x-4 y-2">
            <div class="flex basis-1/9 items-center">
              <label>{{ option.name }}</label>
            </div>
            <div class="flex basis-5/6 flex-row items-center">
              <template v-if="option.word.length > 50">
                <div class="word line-clamp-4 mr-3 basis-2/3 text-ellipsis">
                  <label class="word-expand float-right clear-both mt-5 text-xs text-blue underline" />
                  <label for="">{{ option.word }}</label>
                </div>
                <div class="line-clamp-3 basis-1/3 text-ellipsis">
                  <label>{{ option.translate }}</label>
                </div>
              </template>
              <template v-else>
                <label class="mr-3">{{ option.word }}</label><label>{{ option.translate }}</label>
              </template>
            </div>

            <div class="flex basis-1/6 items-center justify-end" @click="toggleFavoriteOption(option.id)">
              <i :class="[favoritedWords.includes(option.id) ? 'favorited' : 'no-favorite-icon']" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- feature btn  -->
    <div class="mt-2 h-[10%] flex items-end">
      <template v-if="props.type === 'word'">
        <koala-btn label="更多释义" sizes="h-12" color="bg-white text-black" w-full @click="toMoreExplain" />
        <koala-btn label="再做一题" sizes="h-12" ml-3 w-full />
      </template>
      <template v-else>
        <koala-btn label="'返回收藏'" sizes="h-12" color="bg-white text-black" w-full />
        <koala-btn label="'更多释义'" sizes="h-12" w-full @click="toMoreExplain" />
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.word::before {
  content: '';
  float:right;
  width: 10px;
  height:30px;
}
.word-expand::after {
  content: 'more';
}
.no-favorite-icon {
@apply 'i-hugeicons-star w-5 h-5 mr-1  text-black'
}
.favorited {
@apply 'i-lets-icons-star-fill app-active-color h-6 w-7 animate-bounce-in'
}
</style>
