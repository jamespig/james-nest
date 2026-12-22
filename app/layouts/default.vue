<template>
  <Header />
  <main class="min-h-[calc(100dvh-var(--ui-header-height))]">
    <slot />
  </main>
  <Footer />
</template>

<script setup lang="ts">
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
</script>
