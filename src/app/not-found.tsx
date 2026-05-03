import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-3xl place-items-center px-4 py-10 sm:px-6">
      <section className="glass-panel rounded-xl p-6 text-center">
        <h1 className="text-2xl font-semibold text-white">Decision not found</h1>
        <p className="mt-3 text-sm leading-6 text-white/[0.58]">
          This analysis may have been deleted or never existed.
        </p>
        <Link
          href="/history"
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-teal-300 px-4 text-sm font-semibold text-[#06100f]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to history
        </Link>
      </section>
    </main>
  );
}
