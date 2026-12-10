"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_NAME } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-lg text-teal-400 shadow-xs transition group-hover:scale-105">
            🧊
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-slate-900">
              {SITE_NAME}
              <span className="text-teal-600">.com</span>
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Real Freezer Portion Math
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          <Link
            href="/#calculator"
            className="text-sm font-semibold text-teal-700 hover:text-teal-900"
          >
            Calculator
          </Link>
          {CLUSTERS.slice(0, 5).map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              {c.shortName}
            </Link>
          ))}
          <Link
            href="/about/"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          >
            Methodology
          </Link>
          <button
            type="button"
            onClick={() => openChat()}
            className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-700 cursor-pointer"
          >
            Ask Freezer AI
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="grid grid-cols-1 gap-2">
            <Link
              href="/#calculator"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800"
            >
              Freezer Batch Calculator
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
            <Link
              href="/about/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              About &amp; Testing Methodology
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
