<script setup lang="ts">
import { nextQuestionKey } from '@src/types'

const props = defineProps<{ type?: string }>()

const showExplain = ref(false)
const toggleExplainPanel = () => {
  showExplain.value = !showExplain.value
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
    word: 'Sustenance has no effect on the body\'s performance. Sustenance has no effect on th',
    translate: '扩张',
  },
])

const isLoading = ref(true)
const getQuestion = () => {
  setTimeout(() => {
    isLoading.value = false
  }, 3000)
}

const againQuestion = () => {
  isLoading.value = true
  getQuestion()
}
const checkedAnswer = ref('')
const correctAnswer = ref('2')
const chooseAnswer = (id: string) => {
  checkedAnswer.value = id
}

onMounted(() => {
  getQuestion()
})
provide(nextQuestionKey, {
  toggleExplainPanel,
  againQuestion,
})
</script>

<!-- 允许样式穿透 -->
<script lang="ts">
export default {
  options: { styleIsolation: 'shared' },
}
</script>

<template>
  <div class="h-full app-bg-color p-3">
    <wd-popup
      v-model="showExplain" position="bottom" custom-style="border-radius:15px 15px 0 0;" closable
      custom-class="explain-panel"
    >
      <div class="mx-1 my-3">
        <label for="查看释义" class="typography-default-base-extrabold-900-0">查看释义</label>
      </div>
      <ViewExplain :type="props.type" class="mt-5 h-[75vh]" />
    </wd-popup>
    <!-- question -->
    <div v-if="isLoading" class="h-full p-3">
      <LoadingList v-for="item in 4" :key="item" />
    </div>
    <div v-else class="h-full flex flex-col">
      <div class="h-[80%] overflow-y-scroll animate-slide-enter keyframes-slide">
        <div class="mb-5">
          <div class="min-h-[10%] text-pretty typography-default-sm-normal-90-5" m="t-2 b-2">
            Many ancient civilizations had to abandon their settlements due to climate change, leaving behind artifacts
            that
            archaeologists now study.
          </div>
          <div class="mb-2 min-h-[10%] text-pretty text-sm app-text-active-color leading-5">
            Which of the following could best replace 'abandon' in this sentence?Which of the following could best
            replace 'abandon' in this sentence?
          </div>
        </div>
        <!-- answer option -->
        <div class="flex flex-col justify-center typography-default-sm-normal-90-3">
          <div
            v-for="option in answerOptions" :key="option.id" class="mb-3 min-h-15 center rounded-xl bg-white"
            :class="[checkedAnswer === option.id ? 'conrrect-container' : '']" @click="chooseAnswer(option.id)"
          >
            <div class="w-full flex flex-row" p="x-4 y-2">
              <div class="flex basis-1/8 items-center">
                <label>{{ option.name }}</label>
              </div>
              <div class="flex basis-7/8 items-center">
                <label class="mr-1">{{ option.word }}</label>
              </div>
              <div class="flex basis-1/8 items-center justify-end">
                <i
                  v-if="checkedAnswer === option.id && correctAnswer === option.id" :key="option.id"
                  class="i-hugeicons-tick-01 h-6 w-6 animate-bounce-in app-text-success-color"
                />
                <i
                  v-if="checkedAnswer === option.id && correctAnswer !== option.id"
                  class="i-hugeicons-multiplication-sign h-6 w-6 animate-head-shake app-text-error-color"
                />
              </div>
            </div>
          </div>
          <div v-if="checkedAnswer" class="mt-6 typography-sm-gray-900-extrabold-4">
            正确答案: B
          </div>
        </div>
      </div>
      <!-- feature btn  -->
      <div class="h-[15%] flex items-end">
        <template v-if="props.type === 'word'">
          <koala-btn label="查看释义" color="bg-white text-black" class="w-full" @click="toggleExplainPanel" />
          <koala-btn label="再做一题" class="ml-3 w-full" @click="againQuestion" />
        </template>
        <template v-else>
          <koala-btn label="'查看释义'" />
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.explain-panel) {
@apply 'h-[82vh] app-bg-color! p-3 overflow-y-hidden!'
}
.conrrect-container {
@apply 'app-border-color border-solid border-1 font-semibold'
}
</style>
