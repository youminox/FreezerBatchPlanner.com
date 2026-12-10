import type { Metadata } from "next";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/amazon-affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
      <h1 className="font-display text-3xl font-bold text-slate-950">
        Amazon Affiliate Disclosure
      </h1>
      <p className="text-xs text-slate-500">Last updated: December 10, 2026</p>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950">
        <p className="font-semibold">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </p>
      </div>

      <p>
        {SITE_DOMAIN}, owned and operated by <strong>{OWNER_NAME}</strong> (domiciled in{" "}
        <strong>{OWNER_LOCATION}</strong>, contact:{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-teal-700 underline">
          {OWNER_EMAIL}
        </a>
        ), participates in the Amazon Services LLC Associates Program and the Amazon EU Associates
        Programme—affiliate advertising programs designed to provide a means for sites to earn
        advertising fees by advertising and linking to Amazon.com (tracking ID:{" "}
        <code>{AMAZON_TAG_US}</code>) and Amazon.es (tracking ID: <code>{AMAZON_TAG_ES}</code>).
      </p>

      <h2 className="font-display text-xl font-bold text-slate-900">
        How Affiliate Links Work on This Site
      </h2>
      <p>
        When you click an Amazon product link on {SITE_DOMAIN} and make a qualifying purchase,
        Amazon pays us a small referral commission at <strong>zero extra cost to you</strong>.
        Prices, availability, and delivery terms are determined solely by Amazon and its
        third-party sellers and may change without notice.
      </p>

      <h2 className="font-display text-xl font-bold text-slate-900">
        Our Commitment to Honest Recommendations
      </h2>
      <p>
        Affiliate commissions never dictate which freezer containers, silicone portion trays,
        reusable bags, or label makers we recommend. Every product featured on {SITE_DOMAIN} is
        selected for verified outer dimensions, stacking geometry, cold-temperature durability, and
        practical value for families cooking multi-day batches.
      </p>
    </div>
  );
}
