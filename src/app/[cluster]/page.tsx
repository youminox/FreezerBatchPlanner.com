import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, CLUSTER_MAP, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import AmazonProductCard from "@/components/AmazonProductCard";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) return {};
  const canonical = `${SITE_URL}/${meta.slug}/`;
  return {
    title: `${meta.name} — Freezer Batch Guides`,
    description: meta.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: meta.name,
      description: meta.description,
      siteName: SITE_DOMAIN,
    },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) notFound();

  const articles = getArticlesByCluster(cluster);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: meta.name, item: `${SITE_URL}/${meta.slug}/` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav className="mb-4 flex items-center gap-1.5 text-xs text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-teal-700">
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-800">{meta.name}</span>
      </nav>

      <header className="rounded-3xl bg-slate-900 p-7 text-white sm:p-10">
        <span className="text-3xl">{meta.icon}</span>
        <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{meta.name}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {meta.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-xs">
          <span className="rounded-full bg-amber-500/20 px-3 py-1 font-semibold text-amber-200">
            {transactional.length} Product Comparisons
          </span>
          <span className="rounded-full bg-teal-500/20 px-3 py-1 font-semibold text-teal-200">
            {informational.length} Technical Guides
          </span>
          <Link
            href="/#calculator"
            className="rounded-full bg-white px-3.5 py-1 font-semibold text-slate-900 hover:bg-teal-100"
          >
            Open Freezer Calculator →
          </Link>
        </div>
      </header>

      {/* Featured Transactional Comparisons with .webp photos */}
      {transactional.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Buyer&apos;s Guides &amp; Gear Comparisons ({transactional.length})
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-teal-400 hover:shadow-md"
              >
                {art.imagePath && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-slate-100">
                    <img
                      src={art.imagePath}
                      alt={art.imageAlt || art.title}
                      width={960}
                      height={640}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-4">
                  <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                    Comparison · {art.wordCount.toLocaleString()} words
                  </span>
                  <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-teal-700">
                    {art.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                    {art.metaDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Amazon Gear Card */}
      <AmazonProductCard
        cluster={cluster}
        customFocus={meta.name}
        heading={`Top-Rated Gear for ${meta.shortName}`}
      />

      {/* Complete Static HTML Index of All Informational Guides in this Cluster (2 clicks from Home) */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Complete Directory of {meta.shortName} Guides ({informational.length})
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Every guide below is statically indexed for instant lookup—no JavaScript pagination
          required.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {informational.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.cluster}/${art.slug}/`}
              className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-teal-400"
            >
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-700">
                {art.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600">{art.metaDescription}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
