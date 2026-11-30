import nuxtWorker from '../.output/server/index.mjs'

// Keep this public test deployment out of search indexes, including SSR pages.
export default {
  async fetch(request, env, ctx) {
    const response = await nuxtWorker.fetch(request, env, ctx)
    const headers = new Headers(response.headers)
    headers.set('X-Robots-Tag', 'noindex, nofollow')
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
  },
}
