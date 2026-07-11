import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function Loading() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50">
        <div className="container py-12">
          <div className="h-5 w-16 animate-pulse rounded bg-slate-200" />
          <div className="mt-6 h-9 w-40 animate-pulse rounded bg-slate-200" />
          <div className="mt-2 h-5 w-72 animate-pulse rounded bg-slate-200" />
          <div className="mt-8 divide-y divide-slate-100 rounded-xl bg-white shadow-sm">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="px-6 py-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
