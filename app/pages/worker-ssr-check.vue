<script setup lang="ts">
const { data } = await useFetch('/api/worker-check')
const { data: posts, error } = await useAsyncData('worker-content-check', () => queryCollection('content').all())
useHead({ title: 'Workers SSR test', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>
<template>
  <main style="padding: 2rem">
    <h1>Workers SSR test</h1>
    <p>{{ data?.message }}</p>
    <p>Server response time: {{ data?.renderedAt }}</p>
    <p>Nuxt Content articles: {{ posts?.length ?? 'unavailable' }}</p>
    <p v-if="error">Content query failed</p>
  </main>
</template>
