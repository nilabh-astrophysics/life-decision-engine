import { notFound } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { getDecisionById } from "@/lib/decisions";
import { getPublicError } from "@/lib/errors";
import { ResultView } from "@/components/result-view";

export const dynamic = "force-dynamic";

export default async function DecisionDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decision = await getDecisionByIdSafely(id);

  if (decision.status === "error") {
    return <DecisionError message={decision.message} />;
  }

  if (!decision.data) {
    notFound();
  }

  return (
    <ResultView
      problem={decision.data.problem}
      createdAt={decision.data.createdAt}
      result={{
        recommendation: decision.data.recommendation,
        pros: decision.data.pros,
        cons: decision.data.cons,
        riskScore: decision.data.riskScore,
        confidence: decision.data.confidence,
        simulation: decision.data.simulation
      }}
    />
  );
}

async function getDecisionByIdSafely(id: string) {
  try {
    return {
      status: "success" as const,
      data: await getDecisionById(id)
    };
  } catch (caughtError) {
    return {
      status: "error" as const,
      message: getPublicError(caughtError).message
    };
  }
}

function DecisionError({ message }: { message: string }) {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-3xl place-items-center px-4 py-10 sm:px-6">
      <section className="rounded-xl border border-rose-300/20 bg-rose-300/10 p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-100" aria-hidden="true" />
          <div>
            <h1 className="text-xl font-semibold text-rose-50">Decision unavailable</h1>
            <p className="mt-2 text-sm leading-6 text-rose-50/76">{message}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
