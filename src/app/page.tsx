import { BrainCircuit, Gauge, Hourglass, ShieldAlert } from "lucide-react";
import { DecisionForm } from "@/components/decision-form";

const signals = [
  {
    label: "Risk",
    value: "0-100",
    icon: ShieldAlert,
    color: "text-rose-200"
  },
  {
    label: "Confidence",
    value: "%",
    icon: Gauge,
    color: "text-teal-200"
  },
  {
    label: "Timeline",
    value: "1 / 3 / 5",
    icon: Hourglass,
    color: "text-amber-200"
  }
];

export default function Home() {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:py-14">
      <section className="flex flex-col justify-center">
        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-lg border border-teal-300/20 bg-teal-300/10 px-3 py-2 text-sm text-teal-100">
          <BrainCircuit className="h-4 w-4" aria-hidden="true" />
          Decision intelligence
        </div>

        <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Think through the decision before the decision thinks through you.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white/[0.68] sm:text-lg">
          Enter the problem, get a practical recommendation, tradeoff map, risk score, confidence, and future simulation.
        </p>

        <div className="mt-8">
          <DecisionForm />
        </div>
      </section>

      <aside className="grid content-center gap-4">
        <div className="glass-panel rounded-xl p-5">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-sm font-medium text-white/70">Analysis stack</span>
            <span className="rounded-lg bg-emerald-300/10 px-2.5 py-1 text-xs text-emerald-200">
              Live
            </span>
          </div>

          <div className="grid gap-3">
            {signals.map((signal) => {
              const Icon = signal.icon;

              return (
                <div
                  key={signal.label}
                  className="flex min-h-20 items-center justify-between rounded-lg border border-white/10 bg-white/[0.035] p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className={`grid h-10 w-10 place-items-center rounded-lg bg-white/5 ${signal.color}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-white/[0.72]">{signal.label}</span>
                  </div>
                  <span className="font-mono text-sm text-white">{signal.value}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-amber-200/15 bg-amber-200/[0.06] p-5">
          <p className="text-sm leading-6 text-amber-50/[0.78]">
            Built for real-world ambiguity: career pivots, relocations, relationships, investing in education, and other high-friction choices.
          </p>
        </div>
      </aside>
    </main>
  );
}
