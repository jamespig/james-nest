<script setup lang="ts">
import PageQuote from "~/components/shared/PageQuote.vue";
import queenOfHearts from "~/assets/images/Queen-of-Hearts-Klee.jpg";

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
  <section aria-labelledby="gallery-title">
    <h1 id="gallery-title" class="sr-only">Gallery</h1>
    <PageQuote
      quote="Kunst gibt nicht das Sichtbare wieder, sondern macht sichtbar."
      quote-lang="de"
      author="Paul Klee"
      quote-source="https://de.wikisource.org/wiki/Seite:Schoepferische_Konfession_-_Paul_Klee.pdf/8"
      :image="queenOfHearts"
      artwork="Queen of Hearts (Herzdame), 1921 · National Gallery of Art"
      artwork-source="https://www.nga.gov/artworks/53055-queen-hearts-herzdame"
      tone="paper"
    />
    <div class="mt-10 grid items-start gap-10 sm:grid-cols-2 sm:gap-6">
      <figure v-for="artwork in illustrations" :key="artwork.id">
        <UModal
          :title="artwork.alt"
          :transition="false"
          :ui="{
            overlay: 'bg-black/85',
            content: 'w-[min(90vw,calc(100dvh-7rem),886px)] max-w-none divide-y-0 rounded-none bg-transparent shadow-none ring-0',
            header: 'min-h-11 justify-end p-0 sm:px-0',
            wrapper: 'sr-only',
            close: 'static size-11 justify-center text-white hover:bg-white/10 hover:text-white',
            body: 'p-0 sm:p-0',
          }"
        >
          <button
            type="button"
            :aria-label="`Enlarge ${artwork.alt}`"
            class="block w-full cursor-zoom-in overflow-hidden rounded-lg"
          >
            <img
              :src="artwork.src"
              :alt="artwork.alt"
              :width="artwork.width"
              :height="artwork.height"
              referrerpolicy="no-referrer"
              class="aspect-square w-full object-cover"
            />
          </button>
          <template #body>
            <img
              :src="artwork.src"
              :alt="artwork.alt"
              referrerpolicy="no-referrer"
              class="aspect-square w-full object-contain"
            />
          </template>
        </UModal>
        <figcaption class="mt-3 text-sm text-muted">{{ artwork.alt }}</figcaption>
      </figure>
    </div>
  </section>
</template>
