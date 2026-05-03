export default defineEventHandler((event) => {
  const baseUrl = useRuntimeConfig().public.siteUrl || "https://jamespig.com";

  const robots = `# Robots.txt for your site

  # Allow all bots
  User-agent: *
  Allow: /

  # Disallow private or sensitive areas
  Disallow: /.nuxt/
  Disallow: /.data/
  Disallow: /admin/
  Disallow: /private/

  # Crawl delay (in seconds)
  Crawl-delay: 1

  # Sitemap location
  Sitemap: ${baseUrl}/sitemap.xml
  `;

  setHeader(event, "Content-Type", "text/plain");
  return robots;
});
