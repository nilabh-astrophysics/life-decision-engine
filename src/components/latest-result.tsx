"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, History } from "lucide-react";
import type { LatestDecisionPayload } from "@/lib/types";
import { ResultView } from "@/components/result-view";

export function LatestResult() {
  const [payload, setPayload] = useState<LatestDecisionPayload | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const rawPayload = sessionStorage.getItem("life-decision-engine:latest");

    if (rawPayload) {
      try {
        setPayload(JSON.parse(rawPayload) as LatestDecisionPayload);
      } catch {
        sessionStorage.removeItem("life-decision-engine:latest");
      }
    }

    setHasLoaded(true);
  }, []);

  if (!hasLoaded) {
    return (
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="glass-panel h-72 animate-pulse rounded-xl" />
      </main>
    );
  }

  if (!payload) {
    return (
      <main className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-3xl place-items-center px-4 py-10 sm:px-6">
        <section className="glass-panel rounded-xl p-6 text-center">
          <h1 className="text-2xl font-semibold text-white">No active result</h1>
          <p className="mt-3 text-sm leading-6 text-white/[0.58]">
            Start a new analysis or open a saved decision from history.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-teal-300 px-4 text-sm font-semibold text-[#06100f]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              New analysis
            </Link>
            <Link
              href="/history"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/[0.12] px-4 text-sm font-medium text-white/[0.86]"
            >
              <History className="h-4 w-4" aria-hidden="true" />
              History
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <ResultView
      problem={payload.problem}
      result={payload.result}
      createdAt={payload.createdAt}
    />
  );
}
