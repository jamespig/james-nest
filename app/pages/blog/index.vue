<script setup lang="ts">
import { withTrailingSlash } from "ufo";

const { data: posts } = await useBlogPosts();

const postUrl = (path: string) => withTrailingSlash(path);

useHead({
  title: "Blog",
  meta: [{ name: "referrer", content: "no-referrer" }],
});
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
        :date="new Date(post.date)"
        :image="post.ogImage?.url"
        variant="ghost"
        orientation="vertical"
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
