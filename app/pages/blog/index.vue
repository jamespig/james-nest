<script setup lang="ts">
const { data: posts } = await useBlogPosts();
const route = useRoute();
const selectedSource = computed(() =>
  route.query.source === "ai-generated" ? "ai-generated" : "written-by-myself",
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

useHead({
  title: "Blog",
  meta: [{ name: "referrer", content: "no-referrer" }],
});
</script>

<template>
  <div
    class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col bg-primary-600 sm:flex-row"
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
            ? 'bg-primary-600 text-white'
            : 'bg-white text-secondary transition-colors hover:bg-primary-50',
        ]"
      >
        {{ group.title }}
      </NuxtLink>
    </nav>
    <div class="min-w-0 flex-1 text-default">
      <div v-if="posts?.length">
        <section
          v-for="group in postGroups"
          v-show="selectedSource === group.id"
          :key="group.id"
        >
          <ul
            v-if="group.posts.length"
            role="list"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            <li v-for="post in group.posts" :key="post.path" class="grid">
              <BlogArticleCard :post="post" class="grid min-w-0" />
            </li>
          </ul>
          <div v-else class="px-4 py-10 sm:px-10">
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
      <div v-else class="px-4 py-10 sm:px-10">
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
  </div>
</template>
