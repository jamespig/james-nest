<template>
  <Header />
  <main class="min-h-[calc(100dvh-var(--ui-header-height))]">
    <slot />
  </main>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
</script>
