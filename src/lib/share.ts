import type { DecisionAnalysis } from "@/lib/types";

export function formatResultForShare(problem: string, result: DecisionAnalysis): string {
  return [
    "Life Decision Engine",
    "",
    `Decision: ${problem}`,
    "",
    `Recommendation: ${result.recommendation}`,
    `Risk score: ${result.riskScore}/100`,
    `Confidence: ${result.confidence}%`,
    "",
    "Pros:",
    ...result.pros.map((pro) => `- ${pro}`),
    "",
    "Cons:",
    ...result.cons.map((con) => `- ${con}`),
    "",
    "Future simulation:",
    `Year 1: ${result.simulation.year1}`,
    `Year 3: ${result.simulation.year3}`,
    `Year 5: ${result.simulation.year5}`
  ].join("\n");
}
