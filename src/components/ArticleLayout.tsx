import Link from "next/link";
import type { ArticleData } from "@/lib/articles";
import { getArticleBySlug } from "@/lib/articles";
import { CLUSTER_MAP, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "./AmazonButton";
import AmazonProductCard from "./AmazonProductCard";
import ReadingProgress from "./ReadingProgress";

interface ArticleLayoutProps {
  article: ArticleData;
}

export default function ArticleLayout({ article }: ArticleLayoutProps) {
  const cluster = CLUSTER_MAP[article.cluster];
  const isTransactional = article.type === "transactional";
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;

  const relatedArticles = article.relatedClusterSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is ArticleData => Boolean(a))
    .slice(0, 6);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster?.name || article.cluster,
        item: `${SITE_URL}/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    wordCount: article.wordCount,
    inLanguage: "en-US",
    mainEntityOfPage: canonicalUrl,
    ...(isTransactional && article.imagePath
      ? { image: [`${SITE_URL}${article.imagePath}`] }
      : {}),
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Editorial Testing Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: SITE_URL,
    },
  };

  const faqSchema =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  const itemListSchema =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: article.products.length,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {itemListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
      )}

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-teal-700">
            Home
          </Link>
          <span>/</span>
          <Link href={`/${article.cluster}/`} className="hover:text-teal-700">
            {cluster?.shortName || article.cluster}
          </Link>
          <span>/</span>
          <span className="text-slate-700 font-medium line-clamp-1">{article.title}</span>
        </nav>

        {/* Visible Affiliate Disclosure near top */}
        <div className="mb-5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-950">
          <strong>Affiliate Disclosure:</strong> {SITE_DOMAIN} is reader-supported. When you buy
          freezer containers, trays, bags, or label makers through our Amazon links, we may earn a
          small commission at no extra cost to you.{" "}
          <Link href="/amazon-affiliate-disclosure/" className="underline font-medium">
            Read our full disclosure
          </Link>
          .
        </div>

        {/* Header */}
        <header className="border-b border-slate-200 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`rounded-full px-3 py-1 font-semibold ${
                isTransactional
                  ? "bg-amber-100 text-amber-900"
                  : "bg-teal-100 text-teal-900"
              }`}
            >
              {isTransactional ? "Product Comparison & Buyer's Guide" : "Technical Freezer Planning Guide"}
            </span>
            <Link
              href={`/${article.cluster}/`}
              className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700 hover:bg-slate-200"
            >
              {cluster?.icon} {cluster?.shortName}
            </Link>
            <span className="text-slate-500">
              Updated {article.updatedAt} · {article.readTimeMinutes} min read ({article.wordCount.toLocaleString()} words)
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl leading-tight">
            {article.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-slate-600">{article.metaDescription}</p>
        </header>

        {/* Transactional Hero Image ONLY when type === "transactional" and imagePath exists */}
        {isTransactional && article.imagePath && (
          <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            <img
              src={article.imagePath}
              alt={article.imageAlt || article.title}
              width={960}
              height={640}
              className="h-auto w-full object-cover"
            />
          </figure>
        )}

        {/* Direct Answer Box (Snippet / AI Overview optimized) */}
        <section className="my-6 rounded-2xl border-l-4 border-teal-600 bg-teal-50/70 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
            Quick Answer &amp; Key Takeaway
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-800 sm:text-base">
            {article.directAnswer}
          </p>
        </section>

        {/* Above-the-fold Quick Comparison Table for Transactional Pages */}
        {isTransactional && article.comparisonTable && (
          <section id="quick-comparison" className="my-8 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {article.comparisonTable.caption}
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    {article.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {article.comparisonTable.rows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Table of Contents (Jump Links) */}
        <nav
          className="my-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          aria-label="Table of contents"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            In This Guide
          </p>
          <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            {isTransactional && article.products && article.products.length > 0 && (
              <li>
                <a href="#top-products" className="text-teal-700 hover:underline">
                  Top Tested Products Compared ({article.products.length})
                </a>
              </li>
            )}
            {article.sections.map((sec) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`} className="text-teal-700 hover:underline">
                  {sec.heading}
                </a>
              </li>
            ))}
            {isTransactional && article.buyersGuide && (
              <li>
                <a href="#buyers-guide" className="text-teal-700 hover:underline">
                  {article.buyersGuide.heading}
                </a>
              </li>
            )}
            <li>
              <a href="#faqs" className="text-teal-700 hover:underline">
                Frequently Asked Questions
              </a>
            </li>
          </ol>
        </nav>

        {/* Detailed Transactional Product Reviews (4-6 products) */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="top-products" className="my-10 scroll-mt-24 space-y-6">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              In-Depth Product Reviews &amp; Real Freezer Fit Analysis
            </h2>
            {article.products.map((product, index) => (
              <div
                key={product.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                      #{index + 1} · {product.badge}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-950">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-teal-800">
                      Best for: {product.bestFor}
                    </p>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800">
                    {product.priceTier}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs sm:grid-cols-4">
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500">Outer Size</span>
                    <strong className="text-slate-900">{product.exteriorDimensions}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500">Capacity</span>
                    <strong className="text-slate-900">{product.usableCapacity}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500">Material</span>
                    <strong className="text-slate-900">{product.material}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500">Cold Rating</span>
                    <strong className="text-slate-900">{product.coldRating}</strong>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">{product.summary}</p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-50/70 p-3.5">
                    <p className="text-xs font-bold uppercase text-emerald-900">Pros</p>
                    <ul className="mt-2 space-y-1 text-xs text-emerald-950">
                      {product.pros.map((pro) => (
                        <li key={pro} className="flex items-start gap-1.5">
                          <span className="font-bold text-emerald-600">+</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-rose-50/70 p-3.5">
                    <p className="text-xs font-bold uppercase text-rose-900">Cons</p>
                    <ul className="mt-2 space-y-1 text-xs text-rose-950">
                      {product.cons.map((con) => (
                        <li key={con} className="flex items-start gap-1.5">
                          <span className="font-bold text-rose-600">−</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">
                    Verified freezer-safe dimensions · Direct Amazon search
                  </span>
                  <AmazonButton
                    queryUS={product.queryUS}
                    queryES={product.queryES}
                    label="Check Current Price on Amazon"
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main Sections */}
        <div className="space-y-8">
          {article.sections.map((section, idx) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Insert technical comparison table after section 1 on informational articles */}
              {!isTransactional && idx === 1 && article.comparisonTable && (
                <div className="my-8">
                  <h3 className="text-lg font-bold text-slate-900">
                    {article.comparisonTable.caption}
                  </h3>
                  <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                      <thead className="bg-slate-900 text-white">
                        <tr>
                          {article.comparisonTable.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {article.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Buyer's Guide for Transactional Articles */}
        {isTransactional && article.buyersGuide && (
          <section
            id="buyers-guide"
            className="my-10 scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50 p-6"
          >
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              {article.buyersGuide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* Mandatory Contextual Amazon Product Card on ALL pages */}
        <AmazonProductCard
          cluster={article.cluster}
          customFocus={article.amazonProductFocus}
          heading={
            isTransactional
              ? "Top-Rated Freezer Storage Gear Mentioned in This Comparison"
              : "Recommended Freezer Gear for This Setup"
          }
        />

        {/* Calculator CTA */}
        <div className="my-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Free Interactive Tool
            </p>
            <h3 className="mt-1 font-display text-xl font-bold">
              Test Your Exact Drawer Dimensions Before Buying Containers
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              Compare stackable containers vs. silicone bricks and generate a custom shopping list.
            </p>
          </div>
          <Link
            href="/#calculator"
            className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-500"
          >
            Open Freezer Calculator →
          </Link>
        </div>

        {/* FAQs */}
        <section id="faqs" className="my-10 scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {article.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* E-E-A-T Editorial Methodology & Author Box */}
        <section className="my-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            How We Research &amp; Evaluate Products
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Every volumetric calculation and gear comparison on {SITE_DOMAIN} is reviewed by our
            editorial team using measured exterior container footprints, draft-angle taper
            deductions, 10% liquid expansion headspace math, and 0°F (-18°C) seal durability
            standards.{" "}
            <Link href="/about/" className="font-semibold text-teal-700 underline">
              Read our full evaluation methodology
            </Link>
            .
          </p>
        </section>

        {/* Internal Cluster Interlinking (0 orphan pages) */}
        {relatedArticles.length > 0 && (
          <section className="my-10 border-t border-slate-200 pt-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Related Guides in {cluster?.name || article.cluster}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.cluster}/${rel.slug}/`}
                  className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-teal-400 hover:shadow-xs"
                >
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                      rel.type === "transactional"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-teal-50 text-teal-800"
                    }`}
                  >
                    {rel.type === "transactional" ? "Comparison" : "Guide"}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900 group-hover:text-teal-700">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
