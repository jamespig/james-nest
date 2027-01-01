<script setup lang="ts">
defineProps<{
  quote: string;
  quoteLang?: string;
  quoteSource?: string;
  author?: string;
  image: string;
  artwork: string;
  artworkSource: string;
  tone: "signal" | "ink" | "paper";
}>();

const tones = {
  signal: {
    surface: "bg-signal-600 text-white",
    image: "object-[65%_46%] brightness-85",
    overlay: "",
  },
  ink: {
    surface: "bg-ink-950 text-white",
    image: "object-[center_32%]",
    overlay: "bg-ink-950/75",
  },
  paper: {
    surface: "bg-paper-100 text-default",
    image: "object-[center_48%] mix-blend-multiply",
    overlay: "bg-paper-100/75",
  },
};
</script>

<template>
  <figure>
    <div
      class="relative isolate overflow-hidden rounded-lg px-5 py-14 text-center sm:py-20"
      :class="tones[tone].surface"
    >
      <img
        :src="image"
        alt=""
        loading="lazy"
        class="absolute inset-0 -z-20 size-full object-cover"
        :class="tones[tone].image"
      />
      <div
        v-if="tones[tone].overlay"
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10"
        :class="tones[tone].overlay"
      />
      <blockquote
        :cite="quoteSource"
        :lang="quoteLang"
        class="mx-auto max-w-[24ch] text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl"
      >
        {{ quote }}
      </blockquote>
      <p class="mt-4 font-hand text-lg">
        <slot name="attribution">— {{ author }}</slot>
      </p>
    </div>
    <figcaption class="mt-2 text-xs leading-relaxed text-muted sm:text-right">
      <a :href="artworkSource" class="hover:text-primary">{{ artwork }}</a>
    </figcaption>
  </figure>
</template>
