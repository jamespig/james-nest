<script setup lang="ts">
import { withTrailingSlash } from "ufo";
import {
  blogCategoryBackgrounds,
  BlogCategoryImages,
  type BlogCategory,
} from "~/data/blogCategories";

const props = defineProps<{
  post: {
    path: string;
    title: string;
    description?: string;
    date: string;
    category: BlogCategory;
  };
}>();

const date = computed(() => props.post.date.slice(0, 10));
const monthAndDay = computed(() => date.value.slice(5).replace("-", ""));
</script>

<template>
  <article
    class="text-paper-900"
    :class="blogCategoryBackgrounds[post.category]"
  >
    <NuxtLink
      :to="withTrailingSlash(post.path)"
      :aria-label="`${post.category}：${post.title}`"
      class="group @container grid min-h-[clamp(23rem,47vw,36rem)] grid-cols-1 content-between gap-[clamp(1rem,3vw,1.5rem)] p-[clamp(1rem,3vw,2rem)] focus-visible:-outline-offset-3"
    >
      <h2
        class="text-[clamp(2.5rem,17cqi,5rem)] leading-[0.94] font-medium tracking-[-0.065em] text-balance wrap-anywhere text-inherit decoration-[0.065em] underline-offset-[0.12em] group-hover:underline group-focus-visible:underline"
      >
        {{ post.title }}
      </h2>
      <img
        :src="BlogCategoryImages[post.category]"
        alt=""
        width="2480"
        height="2480"
        loading="lazy"
        decoding="async"
        class="block h-auto w-[min(64%,15rem)] justify-self-center"
      />
      <div class="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-end gap-4">
        <p
          v-if="post.description"
          class="col-start-2 row-start-1 max-w-[18ch] text-[clamp(1rem,4.5cqi,1.375rem)] leading-[1.15] text-balance wrap-anywhere"
        >
          {{ post.description }}
        </p>
        <time
          :datetime="date"
          class="col-start-1 row-start-1 text-[clamp(1.25rem,6cqi,1.75rem)] leading-none font-medium tabular-nums"
        >
          <span class="sr-only">{{ date }}</span>
          <span aria-hidden="true">{{ monthAndDay }}</span>
        </time>
      </div>
    </NuxtLink>
  </article>
</template>
