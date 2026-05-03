import { NextResponse } from "next/server";
import { getRecentDecisions } from "@/lib/decisions";
import { getPublicError } from "@/lib/errors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const decisions = await getRecentDecisions(30);
    return NextResponse.json({ decisions });
  } catch (error) {
    const publicError = getPublicError(error);
    return NextResponse.json(
      { error: publicError.message },
      { status: publicError.statusCode }
    );
  }
}
