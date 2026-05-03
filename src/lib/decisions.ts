import type { DecisionAnalysis, StoredDecision } from "@/lib/types";
import { getPrisma } from "@/lib/db/prisma";
import { analysisSchema } from "@/lib/validation";

type DecisionRecord = {
  id: string;
  problem: string;
  createdAt: Date;
  result: unknown;
};

function toStoredDecision(record: DecisionRecord): StoredDecision | null {
  const parsed = analysisSchema.safeParse(record.result);

  if (!parsed.success) {
    return null;
  }

  return {
    id: record.id,
    problem: record.problem,
    createdAt: record.createdAt.toISOString(),
    ...parsed.data
  };
}

export async function createDecisionWithResult(
  problem: string,
  result: DecisionAnalysis
): Promise<string | null> {
  const prisma = getPrisma();

  if (!prisma) {
    return null;
  }

  try {
    const decision = await prisma.decision.create({
      data: {
        problem,
        result
      },
      select: {
        id: true
      }
    });

    return decision.id;
  } catch (error) {
    console.warn("Decision was analyzed but could not be saved.", error);
    return null;
  }
}

export async function getRecentDecisions(limit = 20): Promise<StoredDecision[]> {
  const prisma = getPrisma();

  if (!prisma) {
    return [];
  }

  try {
    const records = await prisma.decision.findMany({
      orderBy: {
        createdAt: "desc"
      },
      take: limit
    });

    return records
      .map((record) => toStoredDecision(record))
      .filter((decision): decision is StoredDecision => Boolean(decision));
  } catch (error) {
    console.warn("Decision history is unavailable.", error);
    return [];
  }
}

export async function getDecisionById(id: string): Promise<StoredDecision | null> {
  const prisma = getPrisma();

  if (!prisma) {
    return null;
  }

  try {
    const record = await prisma.decision.findUnique({
      where: {
        id
      }
    });

    return record ? toStoredDecision(record) : null;
  } catch (error) {
    console.warn("Decision detail is unavailable.", error);
    return null;
  }
}
