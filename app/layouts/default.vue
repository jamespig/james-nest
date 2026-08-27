<template>
  <Header />
  <UMain>
    <slot name="left" />
    <slot />
    <slot name="right" />
  </UMain>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
</script>
