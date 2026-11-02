<template>
  <Header />
  <UMain class="min-h-[calc(100dvh-var(--ui-header-height))]">
    <slot name="left" />
    <slot />
    <slot name="right" />
  </UMain>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
</script>
