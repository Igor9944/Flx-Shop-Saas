export default function LocaleLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-3">
        <div className="h-8 w-56 animate-pulse rounded-xl bg-muted" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-lg bg-muted/80" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="fs-card overflow-hidden"
          >
            <div className="aspect-[16/10] w-full animate-pulse bg-muted" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
              <div className="h-4 w-full animate-pulse rounded bg-muted/80" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
