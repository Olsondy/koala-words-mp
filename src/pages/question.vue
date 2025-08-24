<script setup lang="ts">
import Subject from '@/components/views/frame/question/Subject.vue'

const props = defineProps<{ type?: string }>()
const back = () => {
  router.back()
}
</script>

<template>
  <NavbarPage has-navbar navbar-title="TPO & 词汇真题" has-left-arrow :left-click="back">
    <Subject :type="props.type"/>
  </NavbarPage>
</template>

<route lang="yaml">
  layout: main
</route>
