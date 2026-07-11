import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-transparent">
      {/* Subtle grid pattern for light theme */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.1) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Gradient accent */}
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary-600/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary-600/5 blur-3xl" />

      <div className="container relative">
        <div className="flex flex-col justify-center py-6 md:py-10 lg:flex-row lg:items-center lg:gap-16">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
              Since 1994 &middot; Industrial Insulation
            </p>

            <h1 className="mt-4 md:mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-6xl">
              보일러 단열재
              <br />
              <span className="text-primary-600">전문 가공</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 lg:max-w-none">
              CR, NBR, SPONGE, CERAMIC PAPER, MICA 등 산업용 단열재를
              30년간 축적된 기술력으로 정밀 가공합니다.
              도면 기반 맞춤 제작과 빠른 납기를 약속합니다.
            </p>

            <div className="mt-8 md:mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button size="lg" asChild className="gap-2">
                <Link href="/quote">
                  견적 요청
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              >
                <Link href="#products">제품 안내</Link>
              </Button>
            </div>

            {/* Key metrics */}
            <div className="mt-8 lg:mt-12 flex justify-center gap-6 md:gap-8 lg:gap-12 border-t border-slate-200 pt-6 lg:justify-start">
              <div>
                <p className="text-3xl font-bold text-slate-900">30+</p>
                <p className="mt-1 text-sm text-slate-500">년 업력</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">6</p>
                <p className="mt-1 text-sm text-slate-500">주요 소재</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">24h</p>
                <p className="mt-1 text-sm text-slate-500">견적 회신</p>
              </div>
            </div>
          </div>

          {/* Right visual - abstract industrial element */}
          <div className="mt-12 hidden flex-1 lg:mt-0 lg:block">
            <div className="relative mx-auto max-w-md">
              {/* Industrial card grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/50 backdrop-blur-md p-6 ring-1 ring-slate-200">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">내열 온도</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">1,600&#176;C</p>
                  <p className="mt-1 text-sm text-slate-600">CERAMIC PAPER</p>
                </div>
                <div className="rounded-2xl bg-white/50 backdrop-blur-md p-6 ring-1 ring-slate-200">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">맞춤 가공</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">정밀</p>
                  <p className="mt-1 text-sm text-slate-600">도면 기반 제작</p>
                </div>
                <div className="rounded-2xl bg-white/50 backdrop-blur-md p-6 ring-1 ring-slate-200">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">주요 소재</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">CR/NBR</p>
                  <p className="mt-1 text-sm text-slate-600">발포 고무 계열</p>
                </div>
                <div className="rounded-2xl bg-primary-50/50 backdrop-blur-md p-6 ring-1 ring-primary-100">
                  <p className="text-xs font-medium uppercase tracking-wider text-primary-600">견적 문의</p>
                  <p className="mt-2 text-2xl font-bold text-primary-700">Fast</p>
                  <p className="mt-1 text-sm text-primary-600/80">24시간 내 회신</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean bottom divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
    </section>
  );
}
