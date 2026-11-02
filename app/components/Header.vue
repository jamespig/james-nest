<script setup lang="ts">
const route = useRoute();
const isMenuOpen = ref(false);
const menuButton = useTemplateRef<HTMLButtonElement>("menuButton");

const isBlog = computed(() => route.path.startsWith("/blog"));

const closeMenu = () => {
  isMenuOpen.value = false;
};

const onEscape = () => {
  if (isMenuOpen.value) {
    closeMenu();
    menuButton.value?.focus();
  }
};

watch(() => route.fullPath, closeMenu);
</script>

<template>
  <header
    @keydown.esc="onEscape"
    class="sticky top-0 z-20 bg-zinc-50 sm:relative"
  >
    <div class="relative z-10 grid h-18 grid-cols-[1fr_auto_1fr] items-center sm:h-20">
      <span aria-hidden="true" />

      <NuxtLink
        to="/"
        aria-label="Home"
        class="block w-[min(9.875rem,40vw)] focus-visible:outline-3 focus-visible:outline-violet-500 focus-visible:outline-offset-[-3px] sm:w-46"
        @click="closeMenu"
      >
        <NuxtImg
          src="/Jamespig.svg"
          alt=""
          width="250"
          height="49"
          class="h-auto w-full"
        />
      </NuxtLink>

      <nav aria-label="Main navigation" class="hidden h-full justify-self-end sm:flex">
        <NuxtLink
          to="/blog/"
          class="inline-flex h-full w-36 items-center justify-center bg-violet-700 text-xl font-bold text-white transition-colors duration-150 hover:bg-violet-800 focus-visible:outline-3 focus-visible:outline-lime-400 focus-visible:outline-offset-[-4px]"
          :aria-current="isBlog ? 'page' : undefined"
        >
          Blog
        </NuxtLink>
      </nav>

      <button
        ref="menuButton"
        type="button"
        class="grid size-18 touch-manipulation select-none justify-self-end place-items-center transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-violet-500 focus-visible:outline-offset-[-4px] [-webkit-tap-highlight-color:transparent] sm:hidden"
        :class="
          isMenuOpen
            ? 'bg-violet-700 text-white'
            : 'bg-lime-400 text-zinc-900 active:bg-lime-300'
        "
        :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="relative size-5" aria-hidden="true">
          <span
            class="absolute top-0.75 left-0 h-0.5 w-5 bg-current transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
            :class="{ 'translate-y-1.5 rotate-45': isMenuOpen }"
          />
          <span
            class="absolute top-2.25 left-0 h-0.5 w-5 bg-current transition-opacity duration-150 motion-reduce:transition-none"
            :class="{ 'opacity-0': isMenuOpen }"
          />
          <span
            class="absolute top-3.75 left-0 h-0.5 w-5 bg-current transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
            :class="{ '-translate-y-1.5 -rotate-45': isMenuOpen }"
          />
        </span>
      </button>
    </div>

    <Transition
      enter-active-class="transition-[clip-path] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
      enter-from-class="[clip-path:inset(0_0_100%_0)]"
      leave-active-class="transition-[clip-path] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
      leave-to-class="[clip-path:inset(0_0_100%_0)]"
    >
      <nav
        v-show="isMenuOpen"
        id="mobile-navigation"
        aria-label="Mobile navigation"
        class="fixed inset-x-0 top-18 bottom-0 flex flex-col overflow-y-auto overscroll-contain bg-zinc-50 [clip-path:inset(0_0_0_0)] sm:hidden"
      >
        <NuxtLink
          to="/blog/"
          class="flex h-24 w-full shrink-0 items-center justify-center bg-violet-700 text-3xl font-extrabold text-white transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-lime-400 focus-visible:outline-offset-[-4px] active:bg-violet-800"
          :aria-current="isBlog ? 'page' : undefined"
          @click="closeMenu"
        >
          Blog
        </NuxtLink>
      </nav>
    </Transition>
  </header>
</template>
