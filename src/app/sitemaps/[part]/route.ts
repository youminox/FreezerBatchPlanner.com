import { getAllArticles } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

const CHUNK_SIZE = 400;

export async function GET(
  _req: Request,
  context: { params: Promise<{ part: string }> }
) {
  const { part } = await context.params;
  const clean = part.replace(/\.xml$/i, "");
  const now = new Date().toISOString();

  let urls: Array<{ loc: string; lastmod: string; priority: string }> = [];

  if (clean === "core") {
    const corePaths = [
      { path: "/", priority: "1.0" },
      ...CLUSTERS.map((c) => ({ path: `/${c.slug}/`, priority: "0.9" })),
      { path: "/about/", priority: "0.6" },
      { path: "/carlos-eden-lingan-borja/", priority: "0.7" },
      { path: "/amazon-affiliate-disclosure/", priority: "0.4" },
      { path: "/privacy-policy/", priority: "0.4" },
      { path: "/terms-of-service/", priority: "0.4" },
      { path: "/legal-notice/", priority: "0.4" },
      { path: "/contact/", priority: "0.5" },
    ];
    urls = corePaths.map((p) => ({
      loc: `${SITE_URL}${p.path}`,
      lastmod: now,
      priority: p.priority,
    }));
  } else {
    const match = clean.match(/^articles-(\d+)$/);
    const pageNum = match ? Number(match[1]) : 1;
    const all = getAllArticles();
    const start = (pageNum - 1) * CHUNK_SIZE;
    const slice = all.slice(start, start + CHUNK_SIZE);
    urls = slice.map((a) => ({
      loc: `${SITE_URL}/${a.cluster}/${a.slug}/`,
      lastmod: a.updatedAt ? `${a.updatedAt}T00:00:00.000Z` : now,
      priority: a.type === "transactional" ? "0.85" : "0.75",
    }));
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join("\n") +
    `\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
