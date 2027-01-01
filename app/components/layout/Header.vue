<script setup lang="ts">
import { onClickOutside, useMediaQuery } from "@vueuse/core";

const header = useTemplateRef<HTMLElement>("header");
const keyboard = ref(false);
const route = useRoute();
const isMenuOpen = ref(false);
const menuButton = useTemplateRef<HTMLButtonElement>("menuButton");

const links = [
  { label: "Blog", path: "/blog/" },
  { label: "Gallery", path: "/gallery/" },
];

const closeMenu = () => {
  isMenuOpen.value = false;
};

onClickOutside(header, closeMenu);
function onFocusOut(event: FocusEvent) {
  if (!header.value?.contains(event.relatedTarget as Node | null)) closeMenu();
}

const onEscape = () => {
  if (isMenuOpen.value) {
    keyboard.value = true;
    closeMenu();
    menuButton.value?.focus();
  }
};

watch(useMediaQuery("(min-width: 40rem)"), closeMenu);
watch(() => route.fullPath, closeMenu);
</script>

<template>
  <header
    ref="header"
    @focusout="onFocusOut"
    @keydown.esc="onEscape"
    @keydown.tab="keyboard = true"
    class="sticky top-0 z-20 bg-default"
  >
    <div class="mx-auto flex h-(--ui-header-height) max-w-2xl items-center justify-between px-6">
      <NuxtLink to="/" aria-label="Home" class="flex min-h-11 items-center" @click="closeMenu">
        <img src="/Jamespig.svg" alt="" width="92" height="18" />
      </NuxtLink>
      <nav aria-label="Main navigation" class="hidden gap-6 sm:flex">
        <NuxtLink
          v-for="link in links"
          :key="link.path"
          :to="link.path"
          :aria-current="route.path.startsWith(link.path) ? 'page' : undefined"
          class="flex min-h-11 items-center text-[15px] text-muted transition-colors duration-(--motion-feedback) hover:text-default aria-[current=page]:text-primary motion-reduce:transition-none"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
      <button
        id="mobile-navigation-trigger"
        ref="menuButton"
        type="button"
        class="-mr-3 grid size-11 cursor-pointer place-items-center sm:hidden"
        :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        @click="keyboard = !$event.detail; isMenuOpen = !isMenuOpen"
      >
        <span
          class="relative size-5"
          :class="{ '*:transition-none!': keyboard }"
          aria-hidden="true"
        >
          <span
            class="absolute top-0.75 left-0 h-0.5 w-5 bg-current transition-transform duration-200 ease-ui motion-reduce:transition-none"
            :class="{ 'translate-y-1.5 rotate-45': isMenuOpen }"
          />
          <span
            class="absolute top-2.25 left-0 h-0.5 w-5 bg-current transition-opacity duration-(--motion-feedback) motion-reduce:transition-none"
            :class="{ 'opacity-0': isMenuOpen }"
          />
          <span
            class="absolute top-3.75 left-0 h-0.5 w-5 bg-current transition-transform duration-200 ease-ui motion-reduce:transition-none"
            :class="{ '-translate-y-1.5 -rotate-45': isMenuOpen }"
          />
        </span>
      </button>
    </div>

    <Transition
      :css="!keyboard"
      enter-active-class="transition-[clip-path] duration-(--motion-enter) ease-ui motion-reduce:transition-none"
      enter-from-class="[clip-path:inset(0_0_100%_0)]"
      leave-active-class="transition-[clip-path] duration-(--motion-exit) ease-ui motion-reduce:transition-none"
      leave-to-class="[clip-path:inset(0_0_100%_0)]"
    >
      <nav
        v-show="isMenuOpen"
        :inert="!isMenuOpen"
        id="mobile-navigation"
        aria-label="Mobile navigation"
        class="absolute inset-x-0 top-full flex h-[calc(100dvh-var(--ui-header-height))] flex-col overflow-y-auto overscroll-contain bg-default px-6 pt-8 [clip-path:inset(0_0_0_0)] sm:hidden"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.path"
          :to="link.path"
          :aria-current="route.path.startsWith(link.path) ? 'page' : undefined"
          class="flex min-h-16 items-center text-2xl font-medium aria-[current=page]:text-primary"
          @click="closeMenu"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </Transition>
  </header>
</template>
