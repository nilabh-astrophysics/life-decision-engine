import Link from "next/link";
import { ArrowRight, BrainCircuit, Database, Plus } from "lucide-react";
import { getRecentDecisions } from "@/lib/decisions";
import { isDatabaseConfigured } from "@/lib/db/prisma";
import type { StoredDecision } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HistoryPage() {
  const dbEnabled = isDatabaseConfigured();
  const decisions: StoredDecision[] = await getRecentDecisions(30);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-lg border border-teal-300/20 bg-teal-300/10 px-3 py-2 text-sm text-teal-100">
            <BrainCircuit className="h-4 w-4" aria-hidden="true" />
            Saved analyses
          </div>
          <h1 className="text-3xl font-semibold text-white">History</h1>
        </div>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-teal-300 px-4 text-sm font-semibold text-[#06100f]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New analysis
        </Link>
      </div>

      {!dbEnabled ? (
        <section className="rounded-xl border border-amber-200/20 bg-amber-200/10 p-5">
          <div className="flex items-start gap-3">
            <Database className="mt-0.5 h-5 w-5 shrink-0 text-amber-100" aria-hidden="true" />
            <div>
              <h2 className="font-semibold text-amber-50">History disabled</h2>
              <p className="mt-2 text-sm leading-6 text-amber-50/[0.76]">
                Add DATABASE_URL in Vercel to save and show previous decisions.
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {dbEnabled && decisions.length === 0 ? (
        <section className="glass-panel rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold text-white">No decisions yet</h2>
          <p className="mt-3 text-sm leading-6 text-white/[0.58]">
            Your analyzed decisions will appear here after the first run.
          </p>
        </section>
      ) : null}

      <div className="grid gap-3">
        {decisions.map((decision) => (
          <Link
            key={decision.id}
            href={`/decisions/${decision.id}`}
            className="group rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-teal-300/35 hover:bg-white/[0.055]"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="line-clamp-2 text-base font-medium text-white">
                  {decision.problem}
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/[0.56]">
                  {decision.recommendation}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="rounded-lg border border-rose-300/20 bg-rose-300/10 px-3 py-2 font-mono text-xs text-rose-100">
                  Risk {decision.riskScore}
                </span>
                <span className="rounded-lg border border-teal-300/20 bg-teal-300/10 px-3 py-2 font-mono text-xs text-teal-100">
                  {decision.confidence}%
                </span>
                <ArrowRight className="h-4 w-4 text-white/[0.42] transition group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
