import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact the ${SITE_DOMAIN} editorial team for freezer drawer sizing questions, corrections, or legal inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
      <h1 className="font-display text-3xl font-bold text-slate-950">Contact {SITE_DOMAIN}</h1>
      <p>
        Have a tricky freezer drawer layout, a container dimension update, or an editorial question?
        You can ask our instant <strong>Freezer Batch AI</strong> assistant in the bottom-right
        corner of any page, or reach our publisher directly by email.
      </p>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <p>
          <strong>Publisher:</strong> {OWNER_NAME}
        </p>
        <p>
          <strong>Location:</strong> {OWNER_LOCATION}
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-teal-700 underline">
            {OWNER_EMAIL}
          </a>
        </p>
        <p className="text-xs text-slate-500">
          Typical response time: 1–2 business days for editorial, privacy, and partnership
          inquiries.
        </p>
      </div>
    </div>
  );
}
