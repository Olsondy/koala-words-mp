<script setup lang="ts">
const back = () => {
  router.back()
}
</script>

<template>
  <NavbarPage has-navbar navbar-title="更多释义" has-left-arrow :left-click="back">
    <div class="h-full flex flex-col app-bg-color p-3" >
      <div class="basis-1/3 typography-sm-gray-900-normal-9">
        <p class="text-pretty">
          “Abandon”在此指“永久离开某地”，选项B（desert）有相同含义。选项A（occupy）和D（expand）与句意矛盾；选项C（rebuild）是“重建”，与“离开”无关。迷惑项可能是A，但“occupy”强调占据而非离开。
        </p>
      </div>
    </div>
  </NavbarPage>
</template>

<route lang="yaml">
  layout: main
</route>
