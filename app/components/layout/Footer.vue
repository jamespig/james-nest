<script setup lang="ts">
import { useTimeoutFn } from "@vueuse/core";
import mascot from "~/assets/images/mascot.PNG";
import montaignesPortrait from "~/assets/images/Michel-de-Montaigne.png";

type Peek = "montaigne" | "mascot";

const activePeek = ref<Peek | null>(null);
const peekHoldMs = 2200;
const { start: scheduleHide, stop: cancelHide } = useTimeoutFn(
  () => {
    activePeek.value = null;
  },
  peekHoldMs,
  { immediate: false },
);

function hidePeek() {
  cancelHide();
  activePeek.value = null;
}

function togglePeek(peek: Peek) {
  if (activePeek.value === peek) {
    hidePeek();
    return;
  }
  activePeek.value = peek;
  scheduleHide();
}

const links = [
  { label: "Resume", href: "/doc/James_Wang_resume.pdf" },
  { label: "GitHub", href: "https://github.com/jamespig" },
  { label: "Email", href: "mailto:james7766646@gmail.com" },
];
</script>

<template>
  <footer class="mx-auto w-full max-w-2xl px-6 pb-8">
    <div
      class="relative flex flex-col gap-6 pt-2 sm:flex-row sm:items-end sm:justify-between"
    >
      <div
        id="montaigne-portrait"
        :aria-hidden="activePeek !== 'montaigne'"
        class="pointer-events-none absolute bottom-full -left-2 overflow-hidden pr-10 pl-3 sm:pl-4"
      >
        <img
          :src="montaignesPortrait"
          alt="Portrait of Michel de Montaigne"
          width="893"
          height="1213"
          loading="lazy"
          class="h-18 w-auto origin-bottom-left transition-transform motion-reduce:transition-none motion-reduce:duration-0 sm:h-24"
          :class="
            activePeek === 'montaigne'
              ? 'translate-y-[25%] duration-(--motion-enter) ease-[cubic-bezier(0.18,0.9,0.35,1.1)]'
              : 'translate-y-[120%] duration-600 ease-ui'
          "
        />
      </div>
      <div
        id="footer-mascot"
        :aria-hidden="activePeek !== 'mascot'"
        class="pointer-events-none absolute bottom-full -left-6 w-36 overflow-hidden sm:right-0 sm:left-auto"
      >
        <img
          :src="mascot"
          alt="Jamespig mascot"
          width="2048"
          height="2048"
          loading="lazy"
          class="size-36 transition-transform motion-reduce:transition-none motion-reduce:duration-0"
          :class="
            activePeek === 'mascot'
              ? 'translate-y-[45%] duration-(--motion-enter) ease-[cubic-bezier(0.18,0.9,0.35,1.1)]'
              : 'translate-y-[120%] duration-600 ease-ui'
          "
        />
      </div>
      <figure class="min-w-0">
        <blockquote>
          <button
            type="button"
            aria-controls="montaigne-portrait"
            aria-describedby="montaigne-portrait-hint"
            :aria-expanded="activePeek === 'montaigne'"
            class="min-h-11 cursor-pointer text-left text-2xl leading-tight font-semibold tracking-tight text-default hover:text-primary"
            @click="togglePeek('montaigne')"
            @keydown.esc="hidePeek"
          >
            <span lang="fr">Que sais-je?</span>
          </button>
          <span id="montaigne-portrait-hint" class="sr-only"
            >Toggle portrait</span
          >
        </blockquote>

        <figcaption
          class="mt-1 flex flex-wrap items-baseline gap-x-2 text-muted"
        >
          <span class="font-hand text-lg leading-tight"
            >Michel de Montaigne</span
          >
          <span class="text-xs">c. 1576</span>
        </figcaption>
      </figure>
      <div class="flex shrink-0 flex-col text-sm text-muted sm:items-end">
        <nav aria-label="Contact" class="flex flex-wrap gap-x-5">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            class="inline-flex min-h-11 items-center hover:text-default"
            >{{ link.label }}</a
          >
        </nav>
        <button
          type="button"
          aria-label="Jamespig mascot"
          aria-controls="footer-mascot"
          :aria-expanded="activePeek === 'mascot'"
          class="inline-flex min-h-11 cursor-pointer items-center self-start sm:self-end"
          @click="togglePeek('mascot')"
          @keydown.esc="hidePeek"
        >
          <img src="/Jamespig.svg" alt="" width="92" height="18" />
        </button>
      </div>
    </div>
  </footer>
</template>
