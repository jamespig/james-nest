// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/ui",
    "@nuxt/fonts",
    "nuxt-og-image",
    "@nuxt/image",
    "@nuxtjs/seo",
    "@nuxt/content",
    "nitro-cloudflare-dev"
  ],
  fonts: {
    families: [
      { name: "Allo", src: "/fonts/AlloVariable.woff2", weight: "100 900", global: true },
      { name: "Noto Sans TC", weights: [400, 700], global: true },
    ],
  },
  ogImage: { zeroRuntime: true },
  ui: {
    colorMode: false,
    fonts: false,
  },
  content: {
    build: {
      markdown: {
        highlight: {
          theme: "github-light-default",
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
    preset: "cloudflare_module",
    cloudflare: {
      deployConfig: true,

      wrangler: {
        d1_databases: [
          {
            binding: 'DB',
            database_name: 'jamespig_articles',
            database_id: '64d3d916-1a6f-4de8-8231-16d74da952f4'
          }
        ]
      },

      nodeCompat: true
    },
  },
  vite: {
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit"],
    },
  },
});
