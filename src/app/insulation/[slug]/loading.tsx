import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function Loading() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50">
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-20">
          <div className="container">
            <div className="mx-auto flex max-w-3xl flex-col items-center">
              <div className="h-12 w-72 animate-pulse rounded bg-slate-700" />
              <div className="mt-6 h-6 w-96 max-w-full animate-pulse rounded bg-slate-700" />
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="container">
            <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-sm">
              <div className="h-7 w-48 animate-pulse rounded bg-slate-200" />
              <div className="mt-6 space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-5 w-full animate-pulse rounded bg-slate-100"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
