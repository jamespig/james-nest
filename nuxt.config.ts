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
    colorMode: false,
  },
  content: {
    build: {
      markdown: {
        highlight: {
          theme: "github-light",
          langs: ["vue", "js", "ts", "html", "css", "json", "shell", "md", "yaml"],
        },
      },
    },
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
