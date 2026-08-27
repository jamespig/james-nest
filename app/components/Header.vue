<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: "Home",
    to: "/",
    active: route.path === "/",
    tooltip: {
      text: "Introduce myself",
    },
  },
  {
    label: "Blog",
    to: "/blog/",
    active: route.path.startsWith("/blog"),
    tooltip: {
      text: "Write some murmurings",
    },
  },
]);
</script>

<template>
  <UHeader>
    <template #title>
      <NuxtImg alt="JamesPig Logo" class="h-6 w-auto" src="/Jamespig.svg" />
    </template>

    <UNavigationMenu
      collapsed
      :items="items"
      variant="link"
      :ui="{
        linkLabel: 'text-lg font-bold',
      }"
    />

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        variant="link"
        :ui="{
          link: 'justify-center',
          linkLabel: 'text-lg font-bold',
        }"
      />
    </template>
  </UHeader>
</template>
