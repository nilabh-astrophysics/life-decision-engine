import { NextResponse } from "next/server";
import { getDecisionById } from "@/lib/decisions";
import { getPublicError } from "@/lib/errors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const decision = await getDecisionById(id);

    if (!decision) {
      return NextResponse.json({ error: "Decision not found." }, { status: 404 });
    }

    return NextResponse.json({ decision });
  } catch (error) {
    const publicError = getPublicError(error);
    return NextResponse.json(
      { error: publicError.message },
      { status: publicError.statusCode }
    );
  }
}
