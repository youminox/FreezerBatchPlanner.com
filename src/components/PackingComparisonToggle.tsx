"use client";

import { useState } from "react";

export default function PackingComparisonToggle() {
  const [mode, setMode] = useState<"round" | "modular">("modular");

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            Visual Space-Waste Audit
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
            Why Container Geometry Decides Your Real Freezer Capacity
          </h2>
        </div>
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("round")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              mode === "round" ? "bg-rose-600 text-white shadow-xs" : "text-slate-600"
            }`}
          >
            Tapered Round Deli Tubs
          </button>
          <button
            type="button"
            onClick={() => setMode("modular")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              mode === "modular" ? "bg-teal-700 text-white shadow-xs" : "text-slate-600"
            }`}
          >
            Modular Rectangles + Silicone Bricks
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">
            Usable Drawer Volume Captured
          </p>
          <p
            className={`mt-2 text-4xl font-extrabold ${
              mode === "round" ? "text-rose-600" : "text-teal-700"
            }`}
          >
            {mode === "round" ? "54%" : "86%"}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {mode === "round"
              ? "Circular rims and sloped 12° container walls leave triangular dead-air gaps between every single tub."
              : "Straight-wall glass/PP boxes and popped silicone cube bricks tile edge-to-edge with zero wasted corner arcs."}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">
            16-oz Adult Portions per 24×14×8 in Drawer
          </p>
          <p
            className={`mt-2 text-4xl font-extrabold ${
              mode === "round" ? "text-rose-600" : "text-teal-700"
            }`}
          >
            {mode === "round" ? "24" : "38"}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {mode === "round"
              ? "Only 6 family-of-4 dinners fit before the upper sliding basket jams against oversized dome lids."
              : "Fits 9.5 full family-of-4 dinners in the exact same French-door drawer—a +58% real-world jump."}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">
            FIFO Visibility &amp; Freezer Burn Risk
          </p>
          <p
            className={`mt-2 text-2xl font-extrabold ${
              mode === "round" ? "text-rose-600" : "text-teal-700"
            }`}
          >
            {mode === "round" ? "High Frost Waste" : "Instant File-View"}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {mode === "round"
              ? "Deep stacked tubs hide older meals at the bottom until ice crystals ruin flavor and texture."
              : "Vertical flat bags and labeled brick stacks let you scan every meal date in 3 seconds with minimal warm air entry."}
          </p>
        </div>
      </div>
    </div>
  );
}
