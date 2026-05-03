"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function Error({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-3xl place-items-center px-4 py-10 sm:px-6">
      <section className="rounded-xl border border-rose-300/20 bg-rose-300/10 p-6 text-center">
        <div className="mx-auto grid h-11 w-11 place-items-center rounded-lg bg-rose-300/10 text-rose-100">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-semibold text-rose-50">Something broke</h1>
        <p className="mt-3 text-sm leading-6 text-rose-50/[0.72]">
          The page could not finish loading. Try again once the service is ready.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-rose-100 px-4 text-sm font-semibold text-rose-950"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Retry
        </button>
      </section>
    </main>
  );
}
