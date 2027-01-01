export default function GamesLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 space-y-2">
        <div className="h-8 w-40 animate-pulse rounded-xl bg-muted" />
        <div className="h-4 w-64 animate-pulse rounded-lg bg-muted/80" />
      </div>
      <div className="fs-card mb-6 space-y-4 p-5">
        <div className="h-11 w-full animate-pulse rounded-xl bg-muted" />
        <div className="flex gap-2">
          <div className="h-7 w-28 animate-pulse rounded-full bg-muted" />
          <div className="h-7 w-24 animate-pulse rounded-full bg-muted" />
          <div className="h-7 w-28 animate-pulse rounded-full bg-muted" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="fs-card overflow-hidden">
            <div className="aspect-[16/10] animate-pulse bg-muted" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-28 animate-pulse rounded bg-muted" />
              <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
              <div className="h-4 w-full animate-pulse rounded bg-muted/80" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
