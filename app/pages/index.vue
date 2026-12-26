<script setup lang="ts">
const { data: latestPosts } = await useAsyncData("home-latest-posts", () =>
  queryCollection("content")
    .where("path", "LIKE", "/blog/%")
    .where("path", "NOT LIKE", "/blog/ai-generated/%")
    .select("path", "title", "description", "date", "category")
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
  <div>
    <UPageHero
      as="section"
      title="Hi, I'm James Wang."
      orientation="horizontal"
      reverse
      :ui="{
        container:
          'grid min-h-[34dvh] max-w-none grid-cols-[minmax(0,42rem)_auto] justify-start gap-0 py-0 sm:px-4 sm:py-0 lg:grid-cols-[minmax(0,42rem)_auto] lg:px-4 lg:py-0',
        wrapper: 'self-center',
        title:
          'text-3xl font-extrabold tracking-normal text-primary sm:text-3xl',
        description: 'mt-0 text-default sm:text-lg',
      }"
    >
      <template #description>
        <p
          class="text-lg *:font-hand *:underline *:underline-offset-[0.2em] *:transition-colors *:duration-300 *:hover:text-primary"
        >
          I'm a <a href="#blog">software engineer</a>,
          <a href="#designer">designer</a>, and <a href="#thinker">thinker</a>.
        </p>
      </template>
      <NuxtImg
        src="https://image.jamespig.com/9A5C5A52-2DF1-410A-87C6-8CED809398B8.png"
        referrerpolicy="no-referrer"
        alt="Self Portrait"
        class="h-full min-h-32 w-full object-cover object-[center_52%] contain-[size] sm:min-h-56"
      />
    </UPageHero>
    <section
      id="blog"
      aria-labelledby="blog-heading"
      class="relative grid snap-x snap-proximity auto-cols-[minmax(min(85vw,20rem),1fr)] grid-flow-col overflow-x-auto"
    >
      <NuxtLink
        to="/blog/"
        class="group flex snap-start flex-col justify-between gap-8 bg-primary p-6 text-white focus-visible:outline-white focus-visible:-outline-offset-4 lg:p-8"
      >
        <h2 id="blog-heading" class="text-6xl tracking-tight text-inherit">
          Blog
        </h2>
        <p class="max-w-[28ch] text-xl leading-snug">
          I write about problems I run into while building software and the
          questions I keep coming back to.
        </p>
        <span
          class="font-medium underline underline-offset-4 group-hover:decoration-2"
        >
          Read all posts
        </span>
      </NuxtLink>
      <BlogArticleCard
        v-for="post in latestPosts"
        :key="post.path"
        :post="post"
        class="grid min-w-0 snap-start"
      />
    </section>
    <section id="thinker" aria-label="Thinker" class="socrates-quote">
      <UContainer
        as="figure"
        class="relative z-10 py-24 text-center sm:py-32 lg:py-40"
      >
        <blockquote
          class="text-5xl font-bold tracking-tight text-pretty sm:text-7xl"
        >
          The unexamined life<br />
          is not worth living.
        </blockquote>
        <figcaption class="mt-6 font-hand text-xl text-secondary">
          — Socrates, in Plato’s <cite>Apology</cite> (38a5–6)
        </figcaption>
      </UContainer>
    </section>
  </div>
</template>

<style scoped>
.socrates-quote {
  position: relative;
  isolation: isolate;
  --quote-red: var(--color-signal-600);
  background-color: var(--quote-red);
}

.socrates-quote::before,
.socrates-quote::after {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: "";
}

.socrates-quote::before {
  background:
    linear-gradient(
      90deg,
      var(--quote-red) 6%,
      color-mix(in srgb, var(--quote-red) 96%, transparent) 42%,
      color-mix(in srgb, var(--quote-red) 86%, transparent) 64%,
      transparent 100%
    ),
    url("~/assets/images/La-Mort-de-Socrate.svg") left 49% / max(125%, 66rem)
      auto no-repeat;
}

.socrates-quote::after {
  opacity: 0.19;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Cpath fill='%23808080' filter='url(%23grain)' d='M0 0h160v160H0z'/%3E%3C/svg%3E");
}

@media (max-width: 47.99rem) {
  .socrates-quote {
    overflow: clip;
  }

  .socrates-quote::before {
    inset-block-start: 2rem;
    min-height: calc(34rem * 888 / 1350);
    background:
      linear-gradient(180deg, var(--quote-red), transparent 6rem),
      url("~/assets/images/La-Mort-de-Socrate.svg") 70% top / cover no-repeat;
  }
}
</style>
