"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Gauge, ShieldAlert, Sparkles } from "lucide-react";
import clsx from "clsx";
import type { DecisionAnalysis } from "@/lib/types";
import { formatResultForShare } from "@/lib/share";

type ResultViewProps = {
  problem: string;
  result: DecisionAnalysis;
  createdAt?: string;
};

function scoreTone(score: number) {
  if (score >= 70) {
    return {
      color: "#fb7185",
      label: "High"
    };
  }

  if (score >= 40) {
    return {
      color: "#fbbf24",
      label: "Moderate"
    };
  }

  return {
    color: "#2dd4bf",
    label: "Low"
  };
}

function RiskBar({ value }: { value: number }) {
  const tone = scoreTone(value);

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-white/[0.64]">Risk score</span>
        <ShieldAlert className="h-4 w-4 text-rose-200" aria-hidden="true" />
      </div>
      <div className="mt-5">
        <div className="flex items-end justify-between gap-4">
          <span className="font-mono text-3xl font-semibold text-white">{value}</span>
          <span className="text-sm font-medium text-white/70">{tone.label}</span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${value}%`, backgroundColor: tone.color }}
          />
        </div>
        <p className="mt-3 text-sm leading-6 text-white/[0.52]">
          Higher values mean more downside, uncertainty, or lock-in.
        </p>
      </div>
    </div>
  );
}

function ConfidencePanel({
  label,
  value,
  suffix
}: {
  label: string;
  value: number;
  suffix: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-white/[0.64]">{label}</span>
        <Gauge className="h-4 w-4 text-teal-200" aria-hidden="true" />
      </div>
      <div className="mt-5">
        <span className="font-mono text-3xl font-semibold text-white">
          {value}
          {suffix}
        </span>
        <p className="mt-3 text-sm leading-6 text-white/[0.52]">
          Confidence reflects context quality, clarity, and decision detail.
        </p>
      </div>
    </div>
  );
}

function PointList({
  title,
  items,
  tone
}: {
  title: string;
  items: string[];
  tone: "pro" | "con";
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
      <h2 className="text-sm font-semibold uppercase text-white/60">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-white/[0.76]">
            <span
              className={clsx(
                "mt-2 h-2 w-2 shrink-0 rounded-full",
                tone === "pro" ? "bg-teal-300" : "bg-rose-300"
              )}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ResultView({ problem, result, createdAt }: ResultViewProps) {
  const [copied, setCopied] = useState(false);
  const shareText = useMemo(() => formatResultForShare(problem, result), [problem, result]);

  async function handleCopy() {
    await navigator.clipboard.writeText(shareText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="glass-panel rounded-xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-lg border border-teal-300/20 bg-teal-300/10 px-3 py-2 text-sm text-teal-100">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              AI recommendation
            </div>
            <h1 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
              {result.recommendation}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-white/[0.58]">{problem}</p>
            {createdAt ? (
              <p className="mt-3 font-mono text-xs text-white/[0.38]">
                {new Intl.DateTimeFormat(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short"
                }).format(new Date(createdAt))}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy result text"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-white/[0.12] px-4 text-sm font-medium text-white/[0.86] transition hover:border-teal-300/40 hover:text-white"
          >
            {copied ? (
              <Check className="h-4 w-4 text-teal-200" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Share"}</span>
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <RiskBar value={result.riskScore} />
        <ConfidencePanel label="Confidence" value={result.confidence} suffix="%" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <PointList title="Pros" items={result.pros} tone="pro" />
        <PointList title="Cons" items={result.cons} tone="con" />
      </div>

      <section className="mt-5 rounded-xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase text-white/60">Future simulation</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            ["Year 1", result.simulation.year1],
            ["Year 3", result.simulation.year3],
            ["Year 5", result.simulation.year5]
          ].map(([year, text]) => (
            <div key={year} className="min-h-40 rounded-lg border border-white/10 bg-[#080b12] p-4">
              <p className="font-mono text-xs text-amber-200">{year}</p>
              <p className="mt-3 text-sm leading-6 text-white/[0.72]">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
