<template>
  <div class="mb-7">
    <div class="mx-5 mt-5 h-3 rounded bg-gray-200 md:w-6 xs:w-10 dark:bg-gray-600"/>

    <div v-for="item in 2" :key="item" class="mx-5 my-6 flex justify-between">
      <span hidden>{{ item }}</span>
      <div class="animated-pulse h-3 rounded bg-gray-200 md:w-13 xs:w-full dark:bg-gray-600"/>
    </div>
  </div>
</template>
