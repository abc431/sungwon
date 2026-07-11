import Link from "next/link";
import { ArrowLeft, Phone, Mail, Clock } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { getInsulationTypes } from "@/lib/data/insulation";
import { COMPANY } from "@/lib/constants";
import type { Metadata } from "next";

// Docker 빌드 시 DB가 없어 빌드타임 프리렌더 불가 — 요청 시 렌더하되
// 데이터는 unstable_cache(1시간 + revalidateTag)로 캐시된다.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "견적 요청",
  description:
    "(주)성원기업사에 단열재 견적을 요청하세요. 24시간 내 빠른 회신을 약속드립니다.",
  alternates: {
    canonical: "/quote",
  },
  openGraph: {
    title: "견적 요청 | (주)성원기업사",
    description: "(주)성원기업사에 단열재 견적을 요청하세요. 24시간 내 빠른 회신을 약속드립니다.",
    url: "/quote",
  },
};

async function getTypes() {
  try {
    return await getInsulationTypes();
  } catch (error) {
    console.error("Failed to fetch insulation types:", error);
    return [];
  }
}

export default async function QuotePage() {
  const insulationTypes = await getTypes();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50">
        <div className="container py-12">
          {/* Breadcrumb */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" />
            홈으로
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-3">
            {/* Left: Form */}
            <div className="lg:col-span-2">
              <div className="rounded-xl bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-bold text-slate-900">견적 요청</h1>
                <p className="mt-2 text-slate-600">
                  아래 양식을 작성해 주시면 담당자가 확인 후 연락드리겠습니다.
                </p>

                <div className="mt-8">
                  <QuoteForm insulationTypes={insulationTypes} />
                </div>
              </div>
            </div>

            {/* Right: Contact Info */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Quick Contact */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-slate-900">
                    빠른 상담
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    급하신 분은 전화나 이메일로 문의해주세요.
                  </p>

                  <ul className="mt-4 space-y-4">
                    <li>
                      <a
                        href={`tel:${COMPANY.phone}`}
                        className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 transition-colors hover:bg-slate-100"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100">
                          <Phone className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">
                            {COMPANY.phone}
                          </p>
                          <p className="text-xs text-slate-500">
                            {COMPANY.hours}
                          </p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 transition-colors hover:bg-slate-100"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100">
                          <Mail className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">
                            {COMPANY.email}
                          </p>
                          <p className="text-xs text-slate-500">24시간 접수</p>
                        </div>
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Response Time */}
                <div className="rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 p-6 text-white">
                  <div className="flex items-center gap-3">
                    <Clock className="h-8 w-8" />
                    <div>
                      <p className="text-2xl font-bold">24시간</p>
                      <p className="text-primary-100">내 빠른 회신</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-primary-100">
                    영업일 기준 24시간 내에 담당자가 연락드립니다. 급한 문의는
                    전화로 연락주세요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
