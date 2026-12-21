<script setup lang="ts">
useHead({
  title: "JamesPig",
  titleTemplate: "%s",
});
</script>

<template>
  <div class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col">
    <div
      class="flex min-w-0 flex-1 items-center justify-center bg-default px-4 text-default"
    >
      <div
        class="self-portrait relative isolate flex min-h-32 w-full max-w-2xl items-center overflow-hidden sm:min-h-56"
      >
        <NuxtImg
          src="https://image.jamespig.com/9A5C5A52-2DF1-410A-87C6-8CED809398B8.png"
          referrerpolicy="no-referrer"
          alt="Self Portrait"
          class="absolute inset-0 size-full object-cover object-[center_52%]"
        />
        <h2
          class="relative z-10 w-full bottom-6 text-center text-[30cqi] leading-none font-hand font-bold tracking-wider text-primary"
        >
          James Wang
        </h2>
      </div>
    </div>
    <UPageHero
      class="socrates-hero"
      :ui="{
        container: 'relative z-10',
        title: 'font-bold',
        description: 'font-hand text-secondary',
      }"
    >
      <template #title>
        The unexamined life<br />
        is not worth living
      </template>
      <template #description>
        <span> recorded in Plato's Apology (38a5–6) by Socrates </span>
      </template>
    </UPageHero>
  </div>
</template>

<style scoped>
.self-portrait {
  container-type: inline-size;
}

.self-portrait::after {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: "";
}

.socrates-hero {
  position: relative;
  isolation: isolate;
  --hero-red: var(--color-signal-600);
  background-color: var(--hero-red);
}

.socrates-hero::before,
.socrates-hero::after {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: "";
}

.socrates-hero::before {
  background:
    linear-gradient(
      90deg,
      var(--hero-red) 6%,
      color-mix(in srgb, var(--hero-red) 96%, transparent) 42%,
      color-mix(in srgb, var(--hero-red) 86%, transparent) 64%,
      transparent 100%
    ),
    url("~/assets/images/La-Mort-de-Socrate.svg") left 49% / max(125%, 66rem)
      auto no-repeat;
}

.socrates-hero::after {
  opacity: 0.19;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Cpath fill='%23808080' filter='url(%23grain)' d='M0 0h160v160H0z'/%3E%3C/svg%3E");
}

@media (max-width: 47.99rem) {
  .socrates-hero {
    overflow: clip;
  }

  .socrates-hero::before {
    inset-block-start: 2rem;
    min-height: calc(34rem * 888 / 1350);
    background:
      linear-gradient(180deg, var(--hero-red), transparent 6rem),
      url("~/assets/images/La-Mort-de-Socrate.svg") 70% top / cover no-repeat;
  }
}
</style>
