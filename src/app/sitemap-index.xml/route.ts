import { getAllArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

const CHUNK_SIZE = 400;

export async function GET() {
  const articles = getAllArticles();
  const articleParts = Math.max(1, Math.ceil(articles.length / CHUNK_SIZE));
  const lastmod = new Date().toISOString();

  const entries = [
    `${SITE_URL}/sitemaps/core.xml`,
    ...Array.from({ length: articleParts }, (_, i) => `${SITE_URL}/sitemaps/articles-${i + 1}.xml`),
  ];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries
      .map(
        (loc) =>
          `  <sitemap>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`
      )
      .join("\n") +
    `\n</sitemapindex>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
