import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal ownership and publisher details for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
      <h1 className="font-display text-3xl font-bold text-slate-950">Legal Notice</h1>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <p>
          <strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Legal Owner / Publisher:</strong> {OWNER_NAME}
        </p>
        <p>
          <strong>Domicile:</strong> {OWNER_LOCATION}
        </p>
        <p>
          <strong>Official Contact Email:</strong>{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-teal-700 underline">
            {OWNER_EMAIL}
          </a>
        </p>
      </div>
      <p>
        All editorial guides, interactive planning tools, and product reviews published on{" "}
        {SITE_DOMAIN} are operated independently by {OWNER_NAME}. Amazon and the Amazon logo are
        trademarks of Amazon.com, Inc. or its affiliates. All other product names and trademarks
        referenced in comparative reviews belong to their respective owners.
      </p>
    </div>
  );
}
