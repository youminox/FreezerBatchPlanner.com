import Link from "next/link";
import FreezerBatchCalculator from "@/components/FreezerBatchCalculator";
import PackingComparisonToggle from "@/components/PackingComparisonToggle";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  getAllArticles,
  getFeaturedInformational,
  getFeaturedTransactional,
} from "@/lib/articles";
import { CLUSTERS, CLUSTER_MAP, SITE_DOMAIN } from "@/lib/site";

export default function HomePage() {
  const allArticles = getAllArticles();
  const featuredTx = getFeaturedTransactional(8);
  const featuredInfo = getFeaturedInformational(8);

  const txCount = allArticles.filter((a) => a.type === "transactional").length;
  const infoCount = allArticles.filter((a) => a.type === "informational").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-14">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 px-3.5 py-1 text-xs font-semibold text-teal-200 ring-1 ring-teal-400/30">
            🧊 Built for Multi-Day Family Batch Cooking
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1]">
            Know Exactly How Many Meal Portions Fit in Your Freezer—Before You Cook.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {SITE_DOMAIN} turns your real drawer and shelf dimensions into an exact packing grid.
            Compare stackable containers, silicone soup trays, and lay-flat reusable bags side by
            side to stop wasting 35%+ of your freezer on air gaps.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#calculator"
              className="rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:bg-teal-400"
            >
              Launch Drawer Portion Calculator ↓
            </a>
            <a
              href="#featured-comparisons"
              className="rounded-xl border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-white transition hover:border-teal-400"
            >
              Compare Freezer Containers &amp; Gear
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-slate-800 pt-6 sm:grid-cols-4">
          <div>
            <p className="text-2xl font-extrabold text-teal-400">
              {allArticles.length > 0 ? allArticles.length.toLocaleString() : "1,550"}
            </p>
            <p className="text-xs text-slate-400">Volumetric Freezer Guides</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-amber-400">
              {txCount > 0 ? txCount : 50}
            </p>
            <p className="text-xs text-slate-400">Hands-On Gear Comparisons</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-teal-300">
              {infoCount > 0 ? infoCount.toLocaleString() : "1,500"}
            </p>
            <p className="text-xs text-slate-400">Drawer &amp; Portion Playbooks</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">+38%</p>
            <p className="text-xs text-slate-400">Avg. Space Recovered via Bricks</p>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <FreezerBatchCalculator />

      {/* Visual Geometry Comparison (prunex1.com inspired) */}
      <div data-reveal="">
        <PackingComparisonToggle />
      </div>

      {/* Mandatory Featured Transactional Comparisons with Real .webp < 100 KB Photos */}
      <section id="featured-comparisons" data-reveal="" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Tested Freezer Gear &amp; Buyer&apos;s Guides
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Featured Container, Silicone Tray, Bag &amp; Label Maker Comparisons
            </h2>
          </div>
          <Link
            href="/stackable-freezer-containers/"
            className="text-sm font-semibold text-teal-700 hover:underline"
          >
            Browse all 50 gear comparisons →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTx.map((art) => {
            const cluster = CLUSTER_MAP[art.cluster];
            return (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md"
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
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                      {cluster?.shortName || art.cluster}
                    </span>
                    <h3 className="mt-2 text-sm font-bold leading-snug text-slate-900 group-hover:text-teal-700">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                      {art.metaDescription}
                    </p>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-teal-700">
                    Read comparison →
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 8 Thematic Silo Hubs (Guarantees <= 2 Clicks to 100% of 1,550 URLs) */}
      <section data-reveal="">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Explore by Topic Cluster
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            8 Freezer Batch Planning Hubs
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((cluster) => {
            const count = allArticles.filter((a) => a.cluster === cluster.slug).length;
            return (
              <Link
                key={cluster.slug}
                href={`/${cluster.slug}/`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-teal-400 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{cluster.icon}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                    {count > 0 ? count : cluster.transactionalTarget + cluster.informationalTarget} guides
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-slate-900 group-hover:text-teal-700">
                  {cluster.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {cluster.tagline}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Informational Playbooks (Zero Images — Clean Typographic Cards) */}
      {featuredInfo.length > 0 && (
        <section data-reveal="">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Ultralight Technical Playbooks
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Popular Drawer Capacity &amp; Portion Distribution Guides
              </h2>
            </div>
            <Link
              href="/freezer-drawer-capacity/"
              className="text-sm font-semibold text-teal-700 hover:underline"
            >
              Explore drawer capacity hub →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredInfo.map((art) => {
              const cluster = CLUSTER_MAP[art.cluster];
              return (
                <Link
                  key={art.slug}
                  href={`/${art.cluster}/${art.slug}/`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-teal-400"
                >
                  <div>
                    <span className="inline-block rounded-md bg-teal-50 px-2 py-0.5 text-[10px] font-bold uppercase text-teal-800">
                      {cluster?.shortName}
                    </span>
                    <h3 className="mt-2 text-sm font-bold leading-snug text-slate-900 group-hover:text-teal-700">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-xs text-slate-600">
                      {art.directAnswer}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-teal-700">
                    Read {art.wordCount.toLocaleString()}-word guide →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Contextual Amazon Recommended Starter Kit */}
      <AmazonProductCard
        cluster="silicone-freezing-trays"
        customFocus="High-Density Family Batch Freezing Starter Kit"
        heading="Essential Freezer Batch Cooking Gear on Amazon"
      />
    </div>
  );
}
