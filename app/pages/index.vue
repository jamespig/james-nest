<script setup lang="ts">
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
        I’m a software engineer, designer, and thinker. I write about the
        decisions I make while building software, especially the ones I end up
        changing my mind about.
      </p>
    </section>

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

    <figure
      class="relative isolate overflow-hidden rounded-lg bg-signal-600 px-5 py-14 text-center text-white sm:py-20"
    >
      <img
        :src="painting"
        alt=""
        loading="lazy"
        class="absolute inset-0 -z-10 size-full object-cover object-[65%_46%] brightness-85"
      />
      <blockquote
        class="mx-auto max-w-[24ch] text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl"
      >
        The unexamined life is not worth living.
      </blockquote>
      <figcaption class="mt-4 font-hand text-lg">
        Socrates, in Plato’s <cite>Apology</cite> (38a)
      </figcaption>
    </figure>
  </div>
</template>
