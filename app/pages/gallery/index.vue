<script setup lang="ts">
const illustrations = [
  {
    id: 1,
    src: "https://image.jamespig.com/676B7BF9-D286-425E-975B-837637E52434_1_105_c.jpeg",
    alt: "It's me",
    width: 886,
    height: 886,
  },
  {
    id: 2,
    src: "https://image.jamespig.com/D71E5F21-30D5-46B8-BECA-53B6E1FF86FD_1_105_c.jpeg",
    alt: "Menina",
    width: 886,
    height: 886,
  },
];

useHead({ title: "Gallery" });
</script>

<template>
  <main class="mx-auto w-full max-w-6xl px-4 py-10 text-zinc-200 sm:px-10">
    <UScrollArea
      v-slot="{ item }"
      :items="illustrations"
      orientation="vertical"
      aria-label="Gallery, scroll to view"
      tabindex="0"
      class="w-full p-4"
      :ui="{ viewport: 'grid grid-cols-1 gap-4 sm:grid-cols-2' }"
    >
      <NuxtImg
        :src="item.src"
        :alt="item.alt"
        :width="item.width"
        :height="item.height"
        loading="eager"
        decoding="async"
        referrerpolicy="no-referrer"
        class="block aspect-square w-full object-cover"
      />
    </UScrollArea>
  </main>
</template>
