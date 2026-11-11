<script setup lang="ts">
import { withTrailingSlash } from "ufo";
import type { BlogCategory } from "~/data/blogCategories";

const { data: posts } = await useBlogPosts();
const route = useRoute();
const selectedSource = computed(() =>
  route.query.source === "ai-generated"
    ? "ai-generated"
    : "written-by-myself",
);
const postGroups = computed(() => [
  {
    id: "written-by-myself" as const,
    path: "/blog/",
    title: "Written by Myself",
    posts: (posts.value ?? []).filter(
      (post) => !post.path.startsWith("/blog/ai-generated/"),
    ),
  },
  {
    id: "ai-generated" as const,
    path: "/blog/?source=ai-generated",
    title: "AI-generated",
    posts: (posts.value ?? []).filter((post) =>
      post.path.startsWith("/blog/ai-generated/"),
    ),
  },
]);
const categoryColors: Record<BlogCategory, string> = {
  Frontend: "bg-lime-300",
  Backend: "bg-cyan-300",
  "UI/UX": "bg-violet-300",
};

const postUrl = (path: string) => withTrailingSlash(path);

useHead({
  title: "Blog",
  meta: [{ name: "referrer", content: "no-referrer" }],
});
</script>

<template>
  <div
    class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col sm:flex-row"
  >
    <nav class="flex sm:flex-col sm:items-end" aria-label="Article source tabs">
      <NuxtLink
        v-for="group in postGroups"
        :key="group.id"
        :to="group.path"
        :aria-current="selectedSource === group.id ? 'page' : undefined"
        :class="[
          'inline-flex h-18 items-center justify-center px-5 text-base font-semibold sm:h-40 sm:w-18 sm:px-3 sm:py-5 sm:[writing-mode:vertical-rl]',
          selectedSource === group.id
            ? 'bg-black text-lime-300'
            : 'bg-violet-700 text-white hover:bg-violet-800 hover:cursor-pointer transition-colors',
        ]"
      >
        {{ group.title }}
      </NuxtLink>
    </nav>
    <main class="min-w-0 flex-1 bg-black px-4 py-10 text-zinc-200 sm:px-10">
      <div v-if="posts?.length" class="mx-auto w-full max-w-lg">
        <section
          v-for="group in postGroups"
          v-show="selectedSource === group.id"
          :key="group.id"
        >
          <h2 class="mb-6 text-2xl font-semibold text-white">
            {{ group.title }}
          </h2>
          <UBlogPosts
            v-if="group.posts.length"
            orientation="vertical"
            :ui="{ base: 'gap-4 lg:gap-4' }"
          >
            <UBlogPost
              v-for="post in group.posts"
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
        </section>
      </div>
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
    </main>
  </div>
</template>
