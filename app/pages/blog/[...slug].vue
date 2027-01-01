<script setup lang="ts">
import BlogCodeBlock from "~/components/blog/BlogCodeBlock.vue";
import { withTrailingSlash } from "ufo";

const route = useRoute();
const site = useSiteConfig();
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const canonicalPath = computed(() => withTrailingSlash(route.path));
const backToBlog = computed(() =>
  route.path.startsWith("/blog/ai-generated/")
    ? "/blog/?source=ai-generated"
    : "/blog/",
);
const { data: blog, error } = await useAsyncData(`blog-${route.path}`, () =>
  queryCollection("content").path(route.path).first(),
);
if (error.value) throw error.value;
if (!blog.value) setResponseStatus(404, "Article not found");

useSchemaOrg(blog.value?.schemaOrg || []);
if (blog.value) {
  const { title, category } = blog.value;
  defineOgImage(
    "Blog",
    { title, category },
    {
      width: 1200,
      height: 630,
      extension: "png",
      alt: title,
    },
  );
}
useSeoMeta({
  title: () => blog.value?.title ?? "Article not found",
  description: () => blog.value?.description,
  // Open Graph
  ogTitle: () => blog.value?.title,
  ogDescription: () => blog.value?.description,
  twitterCard: "summary_large_image",
});
useHead({
  link: [
    {
      rel: "canonical",
      href: () => `${site.url}${canonicalPath.value}`,
    },
  ],
});
</script>

<template>
  <article
    v-if="blog"
    lang="zh-Hant"
    class="mx-auto max-w-140 text-sm leading-6"
  >
    <header>
      <div
        class="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 leading-5"
      >
        <h1
          class="min-w-0 leading-5 text-lg font-medium tracking-normal text-pretty wrap-anywhere"
        >
          {{ blog.title }}
        </h1>
        <time lang="en" :datetime="blog.date" class="text-muted tabular-nums">
          {{ dateFormat.format(new Date(blog.date)) }}
        </time>
      </div>
      <p
        v-if="blog.description"
        class="mt-6 text-sm leading-6 text-pretty text-paper-500"
      >
        {{ blog.description }}
      </p>
      <span
        v-if="route.path.startsWith('/blog/ai-generated/')"
        class="mt-2 block text-[13px] text-muted"
        >AI-generated</span
      >
    </header>
    <details
      v-if="blog.body.toc?.links.length"
      class="my-4 text-[13px] text-muted"
    >
      <summary class="w-fit cursor-pointer hover:text-default">
        On this page
      </summary>
      <ul class="mt-3 space-y-2">
        <li v-for="link in blog.body.toc.links" :key="link.id">
          <NuxtLink :to="`#${link.id}`" class="text-muted hover:text-primary">{{
            link.text
          }}</NuxtLink>
          <ul v-if="link.children?.length" class="mt-2 space-y-2 pl-4">
            <li v-for="child in link.children" :key="child.id">
              <NuxtLink
                :to="`#${child.id}`"
                class="text-muted hover:text-primary"
                >{{ child.text }}</NuxtLink
              >
            </li>
          </ul>
        </li>
      </ul>
    </details>
    <ContentRenderer
      :value="blog"
      :components="{ pre: BlogCodeBlock }"
      class="min-w-0 wrap-anywhere"
    />
    <footer
      class="mt-16 flex flex-wrap items-center justify-between gap-x-4 border-t border-default pt-3 text-[13px] text-muted"
    >
      <NuxtLink
        :to="backToBlog"
        class="inline-flex min-h-11 items-center hover:text-primary"
        >Back to Blog</NuxtLink
      >
      <span
        >{{ blog.category }} ·
        {{
          route.path.startsWith("/blog/ai-generated/")
            ? "AI-generated"
            : "James Wang"
        }}</span
      >
    </footer>
  </article>
  <section v-else class="py-20 text-center">
    <h1>Article not found</h1>
    <NuxtLink :to="backToBlog" class="mt-6 inline-block hover:text-secondary"
      >Back to Blog</NuxtLink
    >
  </section>
</template>
