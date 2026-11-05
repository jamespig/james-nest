<script setup lang="ts">
import { withTrailingSlash } from "ufo";
import type { BlogCategory } from "~/data/blogCategories";

const { data: posts } = await useBlogPosts();
const categoryColors: Record<BlogCategory, string> = {
  Frontend: "bg-lime-300",
  "UI/UX": "bg-violet-300",
};

const postUrl = (path: string) => withTrailingSlash(path);

useHead({
  title: "Blog",
  meta: [{ name: "referrer", content: "no-referrer" }],
});
</script>

<template>
  <UContainer :ui="{ base: 'max-w-lg py-10' }">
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
        :aria-label="`${post.category}：${post.title}`"
        :to="postUrl(post.path)"
        :date="new Date(post.date)"
        variant="naked"
        orientation="vertical"
        :ui="{
          root: ['rounded-none', categoryColors[post.category]],
          body: 'p-5 sm:p-6',
          title: 'text-zinc-950',
          description: 'text-zinc-800',
          date: 'text-zinc-700',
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
