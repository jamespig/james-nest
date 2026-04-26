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

useSeoMeta({
  ogImage: 'https://image.jamespig.com/E27E8E3E-D184-4F02-8A07-E19676D431A9_1_105_c.jpeg',
  twitterImage: 'https://image.jamespig.com/E27E8E3E-D184-4F02-8A07-E19676D431A9_1_105_c.jpeg',
  twitterCard: 'summary_large_image',
})
</script>
