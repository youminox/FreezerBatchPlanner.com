import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing use of ${SITE_DOMAIN} calculators, guides, and AI assistant.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
      <h1 className="font-display text-3xl font-bold text-slate-950">Terms of Service</h1>
      <p className="text-xs text-slate-500">Effective Date: December 10, 2026</p>

      <p>
        By accessing or using <strong>{SITE_DOMAIN}</strong> (owned and operated by{" "}
        <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong>, contact:{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-teal-700 underline">
          {OWNER_EMAIL}
        </a>
        ), you agree to these Terms of Service.
      </p>

      <h2 className="font-display text-xl font-bold text-slate-900">
        1. Informational Purpose &amp; Measurement Disclaimer
      </h2>
      <p>
        All volumetric calculators, container fit tables, freezing safety timelines, and product
        comparisons on {SITE_DOMAIN} are provided for general informational and household planning
        purposes. Always double-check interior drawer clearances (including hinges, door bins, and
        rear evaporator vents) and follow USDA/FDA food safety temperature guidelines (0°F / -18°C)
        before storing perishable food.
      </p>

      <h2 className="font-display text-xl font-bold text-slate-900">
        2. Intellectual Property
      </h2>
      <p>
        All text, calculators, tables, graphics, and original photographs published on{" "}
        {SITE_DOMAIN} are the property of {OWNER_NAME} unless otherwise stated and may not be
        scraped, reproduced, or republished commercially without prior written consent.
      </p>

      <h2 className="font-display text-xl font-bold text-slate-900">
        3. External Links &amp; Third-Party Merchants
      </h2>
      <p>
        {SITE_DOMAIN} links to third-party retailers such as Amazon. We are not the seller of
        record for any product purchased through affiliate links and bear no liability for product
        defects, shipping delays, or pricing discrepancies on external websites.
      </p>
    </div>
  );
}
