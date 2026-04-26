<script setup lang="ts">
const { data: posts } = await useAsyncData("blog-posts", () =>
  queryCollection("content").all(),
);
</script>

<template>
  <UContainer :ui="{ base: 'max-w-lg py-10' }">
    <div class="space-y-4">
      <h1>Blog</h1>
      <!-- 文章列表 -->
      <UBlogPosts v-if="posts.length > 0" orientation="vertical">
        <UBlogPost
          v-for="post in posts"
          :key="post.path"
          :title="post.title"
          :description="post.description"
          :to="post.path"
          :date="new Date(post.meta.date)"
          variant="ghost"
          orientation="vertical"
          class="mb-4"
          :ui="{
            date: 'text-secondary-700',
            description: 'text-secondary-700',
          }"
        />
      </UBlogPosts>
      <div v-else>
        <UAlert
          title="Not found anything..."
          description="No posts found in the blog."
          icon="i-lucide-terminal"
        />
        <UButton
          to="/"
          icon="i-lucide-arrow-left-to-line"
          label="back to home"
          variant="ghost"
          class="mt-4"
        />
      </div>
    </div>
  </UContainer>
</template>
