<script setup lang="ts">
import BlogPostList from "~/components/blog/BlogPostList.vue";
import PageQuote from "~/components/shared/PageQuote.vue";
import painting from "~/assets/images/La-Mort-de-Socrate.svg?url";

const { data: latestPosts } = await useAsyncData("home-latest-posts", () =>
  queryCollection("content")
    .where("path", "LIKE", "/blog/%")
    .where("path", "NOT LIKE", "/blog/ai-generated/%")
    .select("path", "title", "date")
    .order("date", "DESC")
    .limit(3)
    .all(),
);

useHead({
  title: "JamesPig",
  titleTemplate: "%s",
});
</script>

<template>
  <div class="space-y-16 sm:space-y-20">
    <section
      class="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 sm:gap-x-12"
    >
      <h1>Hi, I’m James Wang<span class="text-primary">.</span></h1>
      <NuxtImg
        src="https://image.jamespig.com/9A5C5A52-2DF1-410A-87C6-8CED809398B8.png"
        referrerpolicy="no-referrer"
        alt="Self-portrait of James in red glasses"
        class="row-start-1 col-start-2 size-16 rounded-full object-cover object-[center_48%] mix-blend-multiply sm:row-span-2 sm:size-24"
      />
      <p
        class="col-span-full max-w-[48ch] text-[17px] leading-relaxed text-pretty text-muted sm:col-span-1"
      >
        I’m a software engineer, designer, and thinker. <br />
        I write about something that makes me interested, deep dive into it, and
        share my thoughts.
      </p>
    </section>

    <PageQuote
      quote="The unexamined life is not worth living."
      quote-lang="en"
      :image="painting"
      artwork="The Death of Socrates, 1787 · Jacques-Louis David · The Met"
      artwork-source="https://www.metmuseum.org/art/collection/search/436105"
      tone="signal"
    >
      <template #attribution>
        Socrates, in Plato’s <cite>Apology</cite> (38a)
      </template>
    </PageQuote>

    <section aria-labelledby="writing-heading">
      <div class="mb-2 flex items-center justify-between">
        <h2 id="writing-heading">Recent writing</h2>
        <NuxtLink
          to="/blog/"
          class="inline-flex min-h-11 items-center text-sm text-muted hover:text-primary"
        >
          All posts
        </NuxtLink>
      </div>
      <BlogPostList :posts="latestPosts ?? []" />
    </section>
  </div>
</template>
