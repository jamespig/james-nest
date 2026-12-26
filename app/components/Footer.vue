<script setup lang="ts">
const links = [
  { label: "Resume", href: "/doc/James_Wang_resume.pdf" },
  { label: "GitHub", href: "https://github.com/jamespig" },
  { label: "Email", href: "mailto:james7766646@gmail.com" },
];
</script>

<template>
  <footer
    class="bg-[#d4c6b0] bg-[url('/vintage-newspaper.jpg')] bg-cover bg-center text-[#29231d]"
  >
    <nav
      aria-label="contact links"
      class="mx-auto flex flex-wrap justify-center gap-x-8 gap-y-1 px-4 pt-16 pb-2 font-hand md:gap-x-12 md:px-8 md:pt-24 lg:px-12"
    >
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        target="_blank"
        class="inline-flex min-h-12 items-center text-base underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 md:text-lg"
      >
        {{ link.label }}
      </a>
    </nav>
  </footer>
</template>
