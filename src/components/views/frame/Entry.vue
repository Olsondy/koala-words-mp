<script setup lang="ts">
</script>

<template>
  <div class="h-full flex overflow-hidden xs:relative md:static md:flex-row xs:flex-col">
    <!-- navigation-bar -->
    <ViewsMenuNavigation class="navigation xs:order-0 md:order-none" />

    <!-- sidebar -->
    <ViewsFrameSidebar
      class="scrollbar-hidden md:grow-0 xs:grow-1 md:overflow-visible xs:overflow-y-scroll"
    />
  </div>
</template>
