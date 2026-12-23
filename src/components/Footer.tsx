import Link from "next/link";
import {
  CLUSTERS,
  OWNER_EMAIL,
  OWNER_LOCATION,
  SITE_DOMAIN,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="font-display text-xl font-bold text-white">
              FreezerBatchPlanner<span className="text-teal-400">.com</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Independent volumetric freezer capacity guides, multi-drawer meal portion calculators,
              and container comparisons built for families cooking multi-day batches.
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
              As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases at no extra cost
              to you.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Freezer Planning Hubs (1,550 Guides)
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}/`}
                    className="text-xs text-slate-300 transition hover:text-white"
                  >
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Trust, Methodology &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/about/" className="hover:text-white">
                  About Us &amp; Evaluation Methodology
                </Link>
              </li>
              <li>
                <Link href="/amazon-affiliate-disclosure/" className="hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-teal-400 underline-offset-4 hover:text-teal-300"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . ({OWNER_LOCATION})
          </p>
          <p>
            Contact:{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="text-teal-400 hover:underline">
              {OWNER_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
