"use client";

import AmazonButton from "./AmazonButton";
import { getGearForCluster, type AmazonGearItem } from "@/lib/amazon";

interface AmazonProductCardProps {
  cluster: string;
  customFocus?: string;
  heading?: string;
  maxItems?: number;
}

export default function AmazonProductCard({
  cluster,
  customFocus,
  heading = "Recommended Freezer Storage Gear on Amazon",
  maxItems = 2,
}: AmazonProductCardProps) {
  const items: AmazonGearItem[] = getGearForCluster(cluster).slice(0, maxItems);

  return (
    <aside className="my-8 rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/70 via-white to-amber-50/40 p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-block rounded-full bg-teal-900 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-teal-100">
            Verified Fit Gear
          </span>
          <h3 className="mt-1.5 text-lg font-bold text-slate-900">{heading}</h3>
          {customFocus && (
            <p className="text-xs text-slate-600">
              Matched to: <span className="font-medium text-slate-800">{customFocus}</span>
            </p>
          )}
        </div>
        <span className="text-[11px] text-slate-500">
          Affiliate links · Auto-routed US / Spain
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-teal-300"
          >
            <div>
              <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                {item.badge}
              </span>
              <h4 className="mt-2 text-base font-bold text-slate-900 leading-snug">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.subtitle}</p>
              <ul className="mt-3 space-y-1 text-xs text-slate-700">
                {item.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-1.5">
                    <span className="mt-0.5 text-teal-600">✓</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <AmazonButton
                queryUS={item.queryUS}
                queryES={item.queryES}
                label={item.ctaLabel}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-amber-700"
              />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
