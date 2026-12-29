<template>
  <div class="flex min-h-dvh flex-col">
    <Header />
    <main class="mx-auto w-full max-w-2xl flex-1 px-6 py-10 sm:py-16">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
</script>
