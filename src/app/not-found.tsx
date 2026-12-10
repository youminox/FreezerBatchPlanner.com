import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-teal-700">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-slate-900">
        Freezer Guide Not Found
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        The guide or drawer calculation page you requested has moved or does not exist. Return to
        our interactive Freezer Batch Calculator or browse our 8 topic hubs.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Back to Home
        </Link>
        <Link
          href="/#calculator"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-teal-500"
        >
          Open Calculator
        </Link>
      </div>
    </div>
  );
}
