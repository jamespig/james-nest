<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
<script setup lang="ts">
useHead({
  title: "JamesPig Nest",
  meta: [
    { name: "description", content: "JamesPig Nest 是我記錄生活的地方。" },
  ],
  link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.svg" }],
});
</script>
