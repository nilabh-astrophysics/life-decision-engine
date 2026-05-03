import { analyzeWithMock } from "@/lib/ai/mock";
import type { AnalyzeOptions, DecisionAnalysis } from "@/lib/types";

export async function analyzeDecision(
  problem: string,
  options: AnalyzeOptions = {}
): Promise<DecisionAnalysis> {
  return analyzeWithMock(problem, options);
}
