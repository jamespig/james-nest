<script setup lang="ts">
const links = [
  { label: "Resume", href: "/doc/James_Wang_resume.pdf" },
  { label: "GitHub", href: "https://github.com/jamespig" },
  { label: "Email", href: "mailto:james7766646@gmail.com" },
];
</script>

<template>
  <footer class="mx-auto w-full max-w-2xl px-6 pb-8">
    <div class="flex flex-wrap items-center justify-between gap-x-6 border-t border-default pt-4 text-sm text-muted">
      <small class="text-sm">© {{ new Date().getFullYear() }} James Wang</small>
      <nav aria-label="Contact" class="flex gap-5">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="inline-flex min-h-11 items-center hover:text-default"
        >{{ link.label }}</a>
      </nav>
    </div>
  </footer>
</template>
