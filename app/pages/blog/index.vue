<script setup lang="ts">
import BlogPostList from "~/components/blog/BlogPostList.vue";
import PageQuote from "~/components/shared/PageQuote.vue";
import franklinPortrait from "~/assets/images/Benjamin-Franklin-Duplessis.jpg";

const { data: posts } = await useBlogPosts();
const route = useRoute();
const selectedSource = computed(() =>
  route.query.source === "ai-generated" ? "ai-generated" : "written-by-myself",
);
const postGroups = computed(() => [
  {
    id: "written-by-myself" as const,
    path: "/blog/",
    title: "By James",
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

const visiblePosts = computed(() =>
  postGroups.value.find((group) => group.id === selectedSource.value)?.posts ?? [],
);

useHead({
  title: "Blog",
  meta: [{ name: "referrer", content: "no-referrer" }],
});
</script>

<template>
  <section aria-labelledby="blog-title">
    <h1 id="blog-title" class="sr-only">Blog</h1>
    <PageQuote
      quote="Either write things worth reading, or do things worth the writing."
      quote-lang="en"
      author="Benjamin Franklin"
      quote-source="https://usinfo.org/usia/usinfo.state.gov/usa/infousa/facts/loa/bf1738.htm"
      :image="franklinPortrait"
      artwork="Benjamin Franklin · Workshop of Duplessis · The Met"
      artwork-source="https://www.metmuseum.org/art/collection/search/436238"
      tone="ink"
    />
    <nav aria-label="Article source" class="mt-5 mb-6 flex gap-5 text-sm">
      <NuxtLink
        v-for="group in postGroups"
        :key="group.id"
        :to="group.path"
        :aria-current="selectedSource === group.id ? 'page' : undefined"
        class="inline-flex min-h-11 items-center text-muted hover:text-default aria-[current=page]:font-medium aria-[current=page]:text-primary"
      >
        {{ group.title }}
      </NuxtLink>
    </nav>
    <BlogPostList v-if="visiblePosts.length" :posts="visiblePosts" show-description />
    <p v-else class="text-muted">No posts yet.</p>
  </section>
</template>
