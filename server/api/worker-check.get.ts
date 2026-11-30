export default defineEventHandler(() => ({
  message: 'Nuxt server route is running',
  renderedAt: new Date().toISOString(),
}))
