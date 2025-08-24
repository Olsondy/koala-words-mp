<script setup lang="ts">
import { nextQuestionKey } from '@src/types'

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

const nextQuestion = inject(nextQuestionKey)

const nextQa = () => {
  if (!nextQuestion) {
    throw new Error('nextQuestion provider not found')
  }
  nextQuestion.toggleExplainPanel()
  nextQuestion.againQuestion()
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
    word: 'rebuild',
    translate: '重建',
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
      <div class="min-h-[10%] text-pretty typography-default-sm-normal-90-5" m="t-2 b-4">
        Many ancient civilizations had to abandon their settlements due to climate change, leaving behind artifacts that
        archaeologists now study.
      </div>
      <div class="min-h-[10%] text-pretty typography-default-sm-normal-90-5">
        许多古代文明因气候变化不得不放弃他们的定居点，留下了现在考古学家研究的文物。
      </div>
      <div class="mb-2 min-h-[8%] text-pretty text-sm app-text-active-color leading-5">
        Which of the following could best replace 'abandon' in this sentence?
      </div>
      <div class="mb-2 min-h-[5%] text-pretty text-sm app-text-active-color leading-4">
        以下哪一项最能替换句中的“abandon”?
      </div>
      <!-- answer option -->
      <div class="flex flex-col justify-center typography-default-sm-normal-90-4">
        <div v-for="option in answerOptions" :key="option.id" class="mb-3 min-h-15 center rounded-xl bg-white">
          <div class="w-full flex flex-row" p="x-4 y-2">
            <div class="flex basis-1/8 items-center">
              <label>{{ option.name }}</label>
            </div>
            <div class="flex basis-7/8 items-center">
              <p>
                {{ option.word }}
                <span class="ml-2">{{ option.translate }}</span>
              </p>
            </div>
            <div class="flex basis-1/8 items-center justify-end" @click="toggleFavoriteOption(option.id)">
              <i :class="[favoritedWords.includes(option.id) ? 'favorited' : 'no-favorite-icon']" />
            </div>
          </div>
        </div>
      </div>
      <div class="m-2 flex flex-col typography-default-sm-normal-90-4">
        <div class="mb-4">
          <label for="更多释义" class="typography-default-base-extrabold-900-0">更多释义</label>
        </div>
        <div class="mb-1 flex-start">
          <div class="i-lineicons:gemini" />
          <div class="ml-2">
            <label for="核心含义解释" class="typography-default-sm-extrabold-900-0">核心含义解释</label>
          </div>
        </div>
        <div class="indent-sm typography-default-sm-normal-900-5">
          Wispy"的核心含义是"稀薄的、纤细的",常用来形容烟雾、头发等。例如,中文里说"她的头发稀疏",这里的"稀疏"就对应"wispy
        </div>
        <div class="flex-start" m="t-4 b-1">
          <div class="i-lineicons:gemini" />
          <div class="ml-2">
            <label for="错误选项分析" class="typography-default-sm-extrabold-900-0">错误选项分析</label>
          </div>
        </div>
        <div class="flex flex-col indent-sm typography-default-sm-normal-900-5">
          <span>选项A(thick)意为"厚的",与"wispy"意思相反。选项C(dark)和选项D(bright)分别指"黑暗的"和"明亮的",与"稀薄"无关</span>
        </div>
        <div class="flex-start" m="t-4 b-1">
          <div class="i-lineicons:gemini" />
          <div class="ml-2">
            <label for="生活化类比" class="typography-default-sm-extrabold-900-0">生活化类比</label>
          </div>
        </div>
        <div class="flex flex-col indent-sm typography-default-sm-normal-900-5">
          <span>想象你在看清晨的雾气,如果它很稀薄,几乎看不见,你就可以用"wispy"来形容它。</span>
        </div>
      </div>
    </div>
    <!-- feature btn  -->
    <div class="mt-2 h-[10%] flex items-end">
      <template v-if="props.type === 'word'">
        <koala-btn label="再做一题" sizes="h-12" ml-3 w-full @click="nextQa" />
      </template>
      <template v-else>
        <koala-btn label="返回收藏" sizes="h-12" color="bg-white text-black" w-full />
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
/** deprecated */
.word::before {
  content: '';
  float:right;
  width: 10px;
  height:30px;
}
.word-expand::after {
  content: 'more';
}
/** icon */
.no-favorite-icon {
  @apply 'i-lets-icons-star-light w-6 h-6  text-[#666666]'
}
.favorited {
  @apply 'i-lets-icons-star-fill app-active-color h-6 w-6 animate-bounce-in'
}
</style>
