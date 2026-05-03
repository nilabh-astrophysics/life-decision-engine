"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Flame, Loader2, Sparkles } from "lucide-react";
import type { DecisionAnalysis, LatestDecisionPayload } from "@/lib/types";

type AnalyzeResponse = DecisionAnalysis | { error: string };

function isErrorResponse(value: AnalyzeResponse): value is { error: string } {
  return "error" in value;
}

export function DecisionForm() {
  const router = useRouter();
  const [problem, setProblem] = useState("");
  const [brutalHonesty, setBrutalHonesty] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const loadingLabels = ["Analyzing...", "Evaluating risk...", "Simulating future..."];

  useEffect(() => {
    if (!isLoading) {
      setLoadingStep(0);
      return;
    }

    const timer = window.setInterval(() => {
      setLoadingStep((step) => (step + 1) % loadingLabels.length);
    }, 850);

    return () => window.clearInterval(timer);
  }, [isLoading, loadingLabels.length]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedProblem = problem.trim();

    if (trimmedProblem.length < 12) {
      setError("Give the engine a little more context before analysis.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ problem: trimmedProblem, brutalHonesty })
      });

      const data = (await response.json()) as AnalyzeResponse;

      if (!response.ok || isErrorResponse(data)) {
        throw new Error(isErrorResponse(data) ? data.error : "Analysis failed.");
      }

      const payload: LatestDecisionPayload = {
        problem: trimmedProblem,
        createdAt: new Date().toISOString(),
        result: data
      };

      sessionStorage.setItem("life-decision-engine:latest", JSON.stringify(payload));
      router.push("/result");
      router.refresh();
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Something went wrong while analyzing the decision."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-xl p-4 sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor="problem" className="text-sm font-medium text-white">
          Decision problem
        </label>
        <span className="font-mono text-xs text-white/45">{problem.length}/4000</span>
      </div>

      <textarea
        id="problem"
        value={problem}
        onChange={(event) => setProblem(event.target.value.slice(0, 4000))}
        placeholder="Should I leave my stable job to start a small design studio this year?"
        className="mt-3 min-h-44 w-full resize-y rounded-lg border border-white/10 bg-[#080b12] p-4 text-base leading-7 text-white outline-none transition placeholder:text-white/[0.28] focus:border-teal-300/50 focus:ring-4 focus:ring-teal-300/10"
        disabled={isLoading}
      />

      <label className="mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.035] p-3">
        <span className="flex items-center gap-3 text-sm font-medium text-white/80">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-rose-300/10 text-rose-100">
            <Flame className="h-4 w-4" aria-hidden="true" />
          </span>
          Brutal honesty
        </span>
        <input
          type="checkbox"
          checked={brutalHonesty}
          onChange={(event) => setBrutalHonesty(event.target.checked)}
          className="h-5 w-5 accent-teal-300"
          disabled={isLoading}
        />
      </label>

      {error ? (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-rose-300/20 bg-rose-300/10 p-3 text-sm text-rose-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/[0.48]">No secrets are stored in the client.</p>
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-teal-300 px-5 text-sm font-semibold text-[#06100f] transition hover:bg-teal-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{isLoading ? loadingLabels[loadingStep] : "Analyze"}</span>
        </button>
      </div>
    </form>
  );
}
