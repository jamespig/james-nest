// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/ui",
    "nuxt-og-image",
    "@nuxt/image",
    "@nuxtjs/seo",
    "@nuxt/content",
  ],
  ui: {
    // Disable Nuxt UI's color-mode integration so prior `nuxt-color-mode`
    // browser preferences cannot re-enable dark mode.
    colorMode: false,
  },
  css: ["~/assets/css/main.css"],
  image: {
    provider: "none",
    domains: ["image.jamespig.com"],
  },
  routeRules: {
    "/blog": { prerender: true },
    "/blog/**": { prerender: true },
  },
  site:{
    url: process.env.NUXT_PUBLIC_SITE_URL || "https://jamespig.com",
    name: "JamesPig",
    trailingSlash: true,
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/blog"],
    },
  },
  vite: {
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit"],
    },
  },
});
