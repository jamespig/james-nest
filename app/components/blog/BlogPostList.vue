<script setup lang="ts">
import { withTrailingSlash } from "ufo";

defineProps<{
  posts: { path: string; title: string; date: string; description?: string }[];
  showDescription?: boolean;
}>();

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
</script>

<template>
  <ul>
    <li v-for="post in posts" :key="post.path">
      <NuxtLink
        :to="withTrailingSlash(post.path)"
        class="-mx-3 grid min-h-12 grid-cols-[1fr_auto] items-baseline gap-x-4 rounded-lg px-3 py-3 transition-colors duration-(--motion-feedback) hover:bg-paper-100 focus-visible:bg-paper-100 motion-reduce:transition-none"
      >
        <span lang="zh-Hant" class="min-w-0 leading-relaxed font-medium text-pretty wrap-anywhere">{{ post.title }}</span>
        <time :datetime="post.date" class="text-sm whitespace-nowrap text-muted tabular-nums">
          {{ dateFormat.format(new Date(post.date)) }}
        </time>
        <p v-if="showDescription && post.description" lang="zh-Hant" class="col-span-full mt-1 text-sm leading-relaxed text-pretty text-muted">
          {{ post.description }}
        </p>
      </NuxtLink>
    </li>
  </ul>
</template>
