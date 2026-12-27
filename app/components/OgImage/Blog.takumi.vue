<script setup lang="ts">
import { BlogCategoryImages, blogCategoryOgBackgrounds, type BlogCategory } from "~/data/blogCategories";

const props = defineProps<{ title: string; category: BlogCategory }>();
const titleSize = computed(() => {
  const length = Array.from(props.title).length;
  if (length > 42) return "text-[48px]";
  if (length > 24) return "text-[62px]";
  return "text-[76px]";
});
</script>

<template>
  <div
    class="relative flex h-full w-full overflow-hidden font-sans text-[#1c1c1c]"
    :class="blogCategoryOgBackgrounds[category]"
  >
    <img
      :src="BlogCategoryImages[category]"
      referrerpolicy="no-referrer"
      class="absolute bottom-0 right-[-90px] size-[780px]"
      alt=""
    />
    <div class="relative flex h-full w-[745px] flex-col justify-between p-[64px]">
      <img src="/Jamespig.svg" width="220" height="43" alt="Jamespig" />
      <div lang="zh-Hant" class="text-balance font-bold leading-[1.2] tracking-tight break-words" :class="titleSize">
        {{ title }}
      </div>
    </div>
  </div>
</template>
