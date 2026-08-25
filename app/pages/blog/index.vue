<script setup lang="ts">
import { withTrailingSlash } from "ufo";

const { data: posts } = await useAsyncData("blog-posts", async () => {
  const allPosts = await queryCollection("content").all();
  return allPosts.sort((a, b) => {
    const dateA = new Date(a.meta.date).getTime();
    const dateB = new Date(b.meta.date).getTime();
    return dateB - dateA;
  });
});

const postUrl = (path: string) => withTrailingSlash(path);
</script>

<template>
  <UContainer :ui="{ base: 'max-w-lg py-10' }">
    <h1 class="pb-4">Blog</h1>
    <!-- 文章列表 -->
    <UBlogPosts
      v-if="posts.length > 0"
      orientation="vertical"
      :ui="{ base: 'gap-4 lg:gap-4' }"
    >
      <UBlogPost
        v-for="post in posts"
        :key="post.path"
        :title="post.title"
        :description="post.description"
        :to="postUrl(post.path)"
        :date="new Date(post.meta.date)"
        :image="post.ogImage?.url"
        variant="ghost"
        orientation="vertical"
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
  </UContainer>
</template>
