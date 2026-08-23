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
  css: ["~/assets/css/main.css"],
  image: {
    provider: "none",
    domains: ["image.jamespig.com"],
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "https://jamespig.com",
    },
  },
  routeRules: {
    "/blog": { prerender: true },
    "/blog/**": { prerender: true },
  },
  site:{
    url: process.env.NUXT_PUBLIC_SITE_URL || "https://jamespig.com",
    name: "JamesPig Nest",
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/blog", "/sitemap.xml", "/robots.txt"],
    },
  },
  vite: {
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit"],
    },
  },
});
