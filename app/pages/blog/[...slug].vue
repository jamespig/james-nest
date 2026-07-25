<script setup lang="ts">
definePageMeta({
  layout: "blog",
});

const route = useRoute();
const config = useRuntimeConfig();
const { data: blog } = await useAsyncData(`blog-${route.path}`, () =>
  queryCollection("content").path(route.path).first(),
);
useSchemaOrg(blog.value.schemaOrg || []);
useSeoMeta({
  title: () => blog.value?.title,
  description: () => blog.value?.description,
  // Open Graph
  ogTitle: () => blog.value?.title,
  ogDescription: () => blog.value?.description,
  ogImage: () => blog.value?.ogImage.url,
  // Twitter
  twitterImage: () => blog.value?.ogImage.url,
  twitterCard: "summary_large_image",
});
useHead({
  link: [
    {
      rel: "canonical",
      href: () => `${config.public.siteUrl}${route.path}`,
    },
  ],
});
</script>

<template>
  <UPage v-if="blog">
    <UPageHeader :title="blog.title" :description="blog.description" />

    <template #left>
      <div class="space-y-4">
        <UButton
          to="/blog"
          icon="i-lucide-arrow-left-to-line"
          label="back to blog"
          variant="ghost"
          class="mt-4"
        />
        <UContentToc :links="blog.body.toc.links" />
      </div>
    </template>

    <UPageBody>
      <ContentRenderer :value="blog" />
    </UPageBody>
  </UPage>
  <template v-else class="py-20 text-center">
    <UContainer :ui="{ base: 'max-w-lg py-10' }">
      <UAlert
        title="Not found anything..."
        description="The content you are looking for is not found."
        icon="i-lucide-terminal"
      />
      <UButton
        to="/blog"
        icon="i-lucide-arrow-left-to-line"
        label="back to blog"
        variant="ghost"
        class="mt-4"
      />
    </UContainer>
  </template>
</template>
