<script setup lang="ts">
</script>

<template>
  <div class="max-h-fit min-h-[80px] w-full flex items-center justify-between px-5 pb-6 pt-10">
    <p class="typography-default-xl-semibold-60-4">
      <slot name="title" />
    </p>
    <div>
      <slot name="actions" />
    </div>
  </div>
  <slot name="notice" />
</template>
