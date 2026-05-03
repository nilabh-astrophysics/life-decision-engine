export default function HistoryLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-6 h-10 w-44 animate-pulse rounded-lg bg-white/10" />
      <div className="grid gap-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-28 animate-pulse rounded-xl bg-white/[0.06]" />
        ))}
      </div>
    </main>
  );
}
