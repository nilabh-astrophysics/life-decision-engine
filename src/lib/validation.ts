import { z } from "zod";
import type { DecisionAnalysis } from "./types";

export const analyzeRequestSchema = z.object({
  problem: z
    .string()
    .trim()
    .min(12, "Describe the decision in at least 12 characters.")
    .max(4000, "Keep the decision brief under 4,000 characters."),
  brutalHonesty: z.boolean().optional().default(false)
});

const boundedPercent = z.coerce.number().finite().transform((value) => {
  return Math.min(100, Math.max(0, Math.round(value)));
});

export const simulationSchema = z.object({
  year1: z.string().trim().min(1),
  year3: z.string().trim().min(1),
  year5: z.string().trim().min(1)
});

export const analysisSchema = z.object({
  recommendation: z.string().trim().min(1),
  pros: z.array(z.string().trim().min(1)).min(1).max(8),
  cons: z.array(z.string().trim().min(1)).min(1).max(8),
  riskScore: boundedPercent,
  confidence: boundedPercent,
  simulation: simulationSchema
});

export function parseAnalysis(value: unknown): DecisionAnalysis {
  const parsed = analysisSchema.parse(value);

  return {
    recommendation: parsed.recommendation,
    pros: parsed.pros.slice(0, 8),
    cons: parsed.cons.slice(0, 8),
    riskScore: parsed.riskScore,
    confidence: parsed.confidence,
    simulation: parsed.simulation
  };
}
