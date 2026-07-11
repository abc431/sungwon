export default function Loading() {
  return (
    <div>
      <div className="h-8 w-40 animate-pulse rounded bg-slate-200" />
      <div className="mt-2 h-5 w-64 animate-pulse rounded bg-slate-200" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-xl border border-slate-200 bg-white"
          />
        ))}
      </div>
      <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="h-10 animate-pulse bg-slate-50" />
        <div className="divide-y divide-slate-100">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="px-6 py-4">
              <div className="h-5 w-full animate-pulse rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
