<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: "Home",
    to: "/",
    active: route.path === "/",
    icon: 'i-lucide-home',
  },
  {
    label: "Blog",
    to: "/blog/",
    active: route.path.startsWith("/blog"),
    icon: 'i-lucide-book',
  }
]);
</script>

<template>
  <UHeader>
    <template #title>
      <NuxtImg
        alt="JamesPig Logo"
        class="h-6 w-auto"
        src="/Jamespig.svg"
      />
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <UColorModeButton />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5 space-y-4" />
    </template>
  </UHeader>
</template>
