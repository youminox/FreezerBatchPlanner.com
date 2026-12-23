import type { Metadata } from "next";
import Link from "next/link";
import { OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Official Site Owner",
  description:
    "Official ownership profile of FreezerBatchPlanner.com: Carlos Eden Lingan Borja (Charlie Lingan), founder, legal publisher, and editorial director behind our freezer batch portion calculators and container reviews.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: PAGE_URL,
    siteName: SITE_DOMAIN,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of FreezerBatchPlanner.com",
    description:
      "Meet Carlos Eden Lingan Borja (Charlie Lingan), founder and editorial director of FreezerBatchPlanner.com.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${PAGE_URL}#profilepage`,
  url: PAGE_URL,
  name: "Carlos Eden Lingan Borja (Charlie Lingan) — Official Owner of FreezerBatchPlanner.com",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${PAGE_URL}#person`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    jobTitle: "Founder, Legal Owner, and Editorial Director of FreezerBatchPlanner.com",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    knowsAbout: [
      "Freezer drawer volumetric capacity and family meal batch planning",
      "Stackable freezer containers, silicone brick trays, and reusable bags",
      "Cold-proof FIFO labeling and food expansion safety",
      "Digital publishing and independent brand creation",
    ],
  },
};

const CREDENTIALS = [
  {
    name: "You Minox",
    category: "Digital Media & Commerce",
    detail:
      "Focused on practical niche publications, calculation tools, and consumer-first digital properties.",
  },
  {
    name: "Venzzio",
    category: "Brand Development",
    detail:
      "Built around product clarity, modern customer experience, and dependable commercial positioning.",
  },
  {
    name: "Proflimsa",
    category: "Business Operations",
    detail:
      "Rooted in structured operational execution, reliable supply standards, and sustained client trust.",
  },
];

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-teal-700 transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-slate-800">Carlos Eden Lingan Borja</li>
        </ol>
      </nav>

      {/* Layout Variant 1: Classic Single-Column Editorial Dossier */}
      <header className="rounded-3xl border border-teal-200/80 bg-gradient-to-br from-[#f0fdfa] via-white to-slate-50 p-7 sm:p-10 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-teal-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            Official Site Ownership · E-E-A-T
          </span>
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
            freezerbatchplanner.com
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          CARLOS EDEN LINGAN BORJA{" "}
          <span className="text-teal-700">(Charlie Lingan)</span>
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Founder, legal owner, and editorial director of{" "}
          <strong className="text-slate-900">FreezerBatchPlanner.com</strong>, an independent
          kitchen planning resource dedicated to volumetric freezer drawer capacity math, family
          batch-cooking portioning, and cold-tested storage containers.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-700">
          <span className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            Publisher: <strong>{OWNER_NAME}</strong>
          </span>
          <span className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            Location: <strong>{OWNER_LOCATION}</strong>
          </span>
          <span className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            Official Email: <strong>info@charlielingan.com</strong>
          </span>
        </div>
      </header>

      {/* Section 1: Identity & Policy Compliance */}
      <section className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-950">
          Who Owns and Directs FreezerBatchPlanner.com
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          To give every reader, advertiser, and affiliate partner clear accountability, we state
          openly that <strong>freezerbatchplanner.com</strong> is owned by{" "}
          <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>, who serves as
          the founder, legal owner, and editorial director responsible for the calculators, container
          dimension benchmarks, and storage guides published across this domain.
        </p>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          Publishing a transparent ownership record supports full compliance with{" "}
          <strong>Google AdSense</strong> program policies, the{" "}
          <strong>Amazon Associates Operating Agreement</strong>, and Google&apos;s{" "}
          <strong>E-E-A-T</strong> guidelines — making it straightforward to verify who stands
          behind our freezer capacity formulas and independent gear evaluations.
        </p>
      </section>

      {/* Section 2: Real Niche Purpose */}
      <section className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-950">
          Why FreezerBatchPlanner.com Exists for Family Batch Cooking &amp; Freezer Space Math
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          Most batch-cooking advice stops at the stove, ignoring what happens once twenty portions of
          chili, soup, or marinated protein actually reach the freezer. Sloped French-door baskets,
          narrow side-by-side shelves, tapered container walls, and 10% liquid expansion headspace
          regularly leave home cooks with cracked lids, wasted cubic inches, and unlabeled bags
          buried until freezer burn sets in.
        </p>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          FreezerBatchPlanner.com was built to solve that space-planning bottleneck before you buy a
          single set of containers or fill a stockpot. By pairing realistic multi-drawer portion
          calculations with honest comparisons of stackable borosilicate glass boxes, freeze-and-pop
          silicone trays, lay-flat reusable bags, and 0°F cold-proof label makers, the site helps
          busy families cut food waste, protect their grocery budget, and get weeknight dinners out
          of the freezer smoothly.
        </p>
      </section>

      {/* Section 3: Business Trajectory Credential Card */}
      <section className="rounded-2xl border border-slate-200 bg-slate-950 text-slate-200 p-7 sm:p-8 space-y-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
            Entrepreneurial Credentials
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
            Business Ventures &amp; Brand-Building Background of FreezerBatchPlanner&apos;s Founder
          </h2>
        </div>

        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Charlie Lingan is a digital entrepreneur and builder of established brands with years of
          hands-on experience creating practical web tools, specialized media, and customer-centered
          ventures. His business trajectory spans recognized projects including{" "}
          <strong className="text-white">You Minox</strong>,{" "}
          <strong className="text-white">Venzzio</strong>, and{" "}
          <strong className="text-white">Proflimsa</strong>, bringing disciplined operational
          standards to every digital publication he directs.
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          {CREDENTIALS.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-slate-800 bg-slate-900/90 p-5"
            >
              <div className="font-display text-lg font-bold text-white">{item.name}</div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-teal-400">
                {item.category}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Single External Dofollow Founder Link */}
      <section className="rounded-2xl border border-teal-200 bg-[#f0fdfa] p-7 sm:p-8 space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-950 sm:text-2xl">
          More Digital Projects by the Creator of FreezerBatchPlanner.com
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          Readers, editors, or partners who want to learn more about Charlie Lingan&apos;s broader
          entrepreneurial portfolio, digital strategy work, and independent publishing initiatives
          can visit{" "}
          <a
            href="https://charlielingan.com"
            target="_blank"
            rel="noopener"
            className="font-bold text-teal-800 underline decoration-teal-600 underline-offset-4 hover:text-slate-950"
          >
            charlielingan.com
          </a>{" "}
          for complete biographical and project details.
        </p>
      </section>

      {/* Section 5: Direct Official Contact */}
      <section className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-950">
          Direct Inbox for FreezerBatchPlanner.com Readers, Corrections &amp; Partnerships
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          If you have a question about a specific freezer model&apos;s usable drawer dimensions,
          want to suggest a container footprint update, need to report an editorial correction, or
          wish to discuss a commercial inquiry, please write directly to the official owner email:
        </p>

        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Official Contact Address
            </div>
            <a
              href="mailto:info@charlielingan.com"
              className="mt-1 inline-block text-lg font-bold text-teal-700 underline decoration-teal-500/60 underline-offset-4 hover:text-slate-950"
            >
              info@charlielingan.com
            </a>
          </div>
          <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
            <Link
              href="/#calculator"
              className="rounded-full bg-teal-600 px-4 py-2 text-white hover:bg-teal-700 transition-colors"
            >
              Freezer Batch Calculator →
            </Link>
            <Link
              href="/about/"
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-slate-700 hover:border-teal-600 hover:text-teal-700 transition-colors"
            >
              Evaluation Methodology
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-500">
          <Link href="/amazon-affiliate-disclosure/" className="hover:text-teal-700 underline">
            Amazon Affiliate Disclosure
          </Link>
          <Link href="/legal-notice/" className="hover:text-teal-700 underline">
            Legal Notice
          </Link>
          <Link href="/privacy-policy/" className="hover:text-teal-700 underline">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service/" className="hover:text-teal-700 underline">
            Terms of Service
          </Link>
        </div>
      </section>
    </div>
  );
}
