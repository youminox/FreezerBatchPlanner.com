import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy explaining how ${SITE_DOMAIN} handles analytics, cookies, AI chat messages, and affiliate links.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
      <h1 className="font-display text-3xl font-bold text-slate-950">Privacy Policy</h1>
      <p className="text-xs text-slate-500">Effective Date: December 10, 2026</p>

      <p>
        This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
        <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong> (email:{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-teal-700 underline">
          {OWNER_EMAIL}
        </a>
        ), collects, uses, and protects information when you visit our website.
      </p>

      <h2 className="font-display text-xl font-bold text-slate-900">1. Information We Collect</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Freezer Calculator Inputs:</strong> All drawer dimensions and portion
          configurations entered in our interactive calculator are computed locally in your browser.
        </li>
        <li>
          <strong>AI Chat Assistant:</strong> If you use our online Freezer Batch AI chat widget,
          your messages, an anonymous browser visitor ID, and the page URL are stored securely in
          our Supabase database to provide responses and improve our guides. Do not share sensitive
          personal or payment data in the chat.
        </li>
        <li>
          <strong>Regional Amazon Store Routing:</strong> We read your browser&apos;s timezone and
          language locally on your device solely to direct Amazon links to the relevant store
          (Amazon.com or Amazon.es).
        </li>
      </ul>

      <h2 className="font-display text-xl font-bold text-slate-900">
        2. Advertising (Google AdSense) &amp; Affiliate Cookies
      </h2>
      <p>
        We use Google AdSense to display advertisements. Third-party vendors, including Google, use
        cookies to serve ads based on your prior visits to this website or other websites. You may
        opt out of personalized advertising by visiting Google Ads Settings. Outbound links to
        Amazon Associates may place referral cookies governed by Amazon&apos;s own Privacy Notice.
      </p>

      <h2 className="font-display text-xl font-bold text-slate-900">3. Your Privacy Rights</h2>
      <p>
        You may request access to, correction of, or deletion of any inquiry or chat record
        associated with your email or visitor ID by contacting{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-teal-700 underline">
          {OWNER_EMAIL}
        </a>
        .
      </p>
    </div>
  );
}
