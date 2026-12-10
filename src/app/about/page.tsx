import type { Metadata } from "next";
import Link from "next/link";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import AmazonProductCard from "@/components/AmazonProductCard";

export const metadata: Metadata = {
  title: "About Us & Evaluation Methodology",
  description: `Learn how ${SITE_DOMAIN} measures freezer drawer capacity, container footprints, liquid expansion headspace, and 0°F seal durability for multi-day family batch cooking.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <header className="border-b border-slate-200 pb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
          About {SITE_DOMAIN}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
          Real Volumetric Math for Family Batch Cooking
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          {SITE_DOMAIN} was built to solve one recurring kitchen problem: cooking 20+ portions of
          family chili, broth, or baked pasta only to discover the containers will not fit inside
          your freezer drawers.
        </p>
      </header>

      <section className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          How We Research &amp; Evaluate Products
        </h2>
        <p>
          Manufacturer cubic-foot ratings measure empty interior shells—never the real usable space
          left after drawer rails, sloped lower baskets, ice-maker bins, compressor humps, and cold
          airflow gaps. Our editorial team evaluates every container set, silicone portion tray,
          reusable freezer bag, and thermal label maker across five repeatable standards:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>True Outer Lid Footprint vs. Internal Yield:</strong> We measure exterior rim
            width, depth, and stacked height—not just nominal ounce ratings—so your 3D drawer grid
            calculation reflects physical clearance.
          </li>
          <li>
            <strong>Draft-Angle Taper Waste:</strong> Tapered walls and round deli tubs can waste
            28% to 40% of usable drawer volume. We prioritize straight-walled modular rectangles
            and freeze-pop-and-bag silicone cube bricks.
          </li>
          <li>
            <strong>10% Liquid Expansion Headspace:</strong> Broths, soups, and sauces expand up to
            9% when frozen solid. All portion yields in our calculator and tables reserve safe
            headspace to prevent cracked glass and popped lids.
          </li>
          <li>
            <strong>0°F (-18°C) Gasket &amp; Adhesive Durability:</strong> We evaluate silicone
            gaskets, pinch-lock seals, and laminated/dissolvable freezer labels for cold brittleness,
            condensation smudging, and freezer-burn protection over 30- to 90-day rotation cycles.
          </li>
          <li>
            <strong>Editorial Independence:</strong> Our product comparisons are based on geometric
            fit, cold-temperature performance, and real family value—never paid placements.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2 text-sm text-slate-700">
        <h2 className="font-display text-xl font-bold text-slate-900">Ownership &amp; Contact</h2>
        <p>
          <strong>{SITE_DOMAIN}</strong> is owned and operated by{" "}
          <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong>.
        </p>
        <p>
          Editorial inquiries, dimension corrections, and partnership requests:{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-teal-700 underline">
            {OWNER_EMAIL}
          </a>
        </p>
        <p className="pt-2">
          <Link href="/#calculator" className="font-semibold text-teal-700 hover:underline">
            Try the interactive Freezer Batch Calculator →
          </Link>
        </p>
      </section>

      <AmazonProductCard
        cluster="stackable-freezer-containers"
        customFocus="Editor-Verified Stackable Freezer Containers"
      />
    </div>
  );
}
