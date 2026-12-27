<template>
  <div class="flex min-h-dvh flex-col">
    <Header />
    <main class="mx-auto w-full max-w-2xl flex-1 px-6 pt-10 pb-20 sm:pt-16 sm:pb-28">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
</script>
