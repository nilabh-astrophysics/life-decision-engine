import { NextResponse } from "next/server";
import { analyzeDecision } from "@/lib/ai";
import { createDecisionWithResult } from "@/lib/decisions";
import { getPublicError } from "@/lib/errors";
import { analyzeRequestSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { problem, brutalHonesty } = analyzeRequestSchema.parse(body);
    const result = await analyzeDecision(problem, { brutalHonesty });

    await createDecisionWithResult(problem, result);

    return NextResponse.json(result);
  } catch (error) {
    const publicError = getPublicError(error);

    if (publicError.statusCode >= 500) {
      console.error(error);
    }

    return NextResponse.json(
      { error: publicError.message },
      { status: publicError.statusCode }
    );
  }
}
