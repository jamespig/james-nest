<template>
  <Header />
  <UMain>
    <slot name="left" />
    <slot />
    <slot name="right" />
  </UMain>
  <Footer />
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
import Footer from "../components/Footer.vue";
</script>
