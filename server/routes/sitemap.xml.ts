export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const baseUrl =
    (config.public?.siteUrl as string | undefined) ?? "https://jamespig.com";

  // 獲取所有 blog 內容
  let blogs: any[] = [];
  try {
    const allContent = await queryCollection("content")
      .select("path")
      .all();
    blogs = allContent.filter((item) => item.path?.startsWith("/blog/")) || [];
  } catch {
    blogs = [];
  }

  // 定義靜態路由
  const staticRoutes = [
    { url: "", priority: "1.0", changefreq: "weekly" },
    { url: "/blog", priority: "0.9", changefreq: "weekly" },
    { url: "/portfolio", priority: "0.8", changefreq: "monthly" },
  ];

  // 生成所有 URL entries
  const urls = [
    // 靜態路由
    ...staticRoutes.map((route) => ({
      loc: `${baseUrl}${route.url}`,
      lastmod: new Date().toISOString().split("T")[0],
      priority: route.priority,
      changefreq: route.changefreq,
    })),
    // 動態 blog 路由
    ...blogs.map((blog) => {
      const blogPath = blog.path || "";
      const lastmodDate = new Date().toISOString().split("T")[0];
      return {
        loc: `${baseUrl}${blogPath}`,
        lastmod: lastmodDate,
        priority: "0.7",
        changefreq: "monthly",
      };
    }),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${urls
      .map(
        (url) => `<url>
        <loc>${escapeXml(url.loc ?? "")}</loc>
        <lastmod>${url.lastmod}</lastmod>
        <changefreq>${url.changefreq}</changefreq>
        <priority>${url.priority}</priority>
      </url>`,
      )
      .join("\n")}
    </urlset>`;

  setHeader(event, "Content-Type", "application/xml");
  return xml;
});

// 轉義 XML 特殊字符
function escapeXml(input: string | undefined): string {
  if (!input) return "";
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  };
  return input.replace(/[&<>"']/g, (char: string) => map[char] ?? char);
}
