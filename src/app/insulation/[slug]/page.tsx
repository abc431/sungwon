import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const type = await prisma.insulationType.findUnique({
    where: { slug },
  });

  if (!type || !type.isSeoEnabled) {
    return {
      title: "페이지를 찾을 수 없습니다",
    };
  }

  const pageUrl = `/insulation/${slug}`;

  return {
    title: type.metaTitle || `${type.name} | (주)성원기업사`,
    description: type.metaDescription || type.description || undefined,
    keywords: type.seoKeywords?.split(",").map((k) => k.trim()) || undefined,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: type.metaTitle || type.name,
      description: type.metaDescription || type.description || undefined,
      url: pageUrl,
    },
  };
}

// Use dynamic rendering - no static generation at build time
export const dynamic = "force-dynamic";
export const revalidate = 3600;

async function getInsulationType(slug: string) {
  const type = await prisma.insulationType.findUnique({
    where: { slug },
  });
  return type;
}

export default async function InsulationTypePage({ params }: Props) {
  const { slug } = await params;
  const type = await getInsulationType(slug);

  if (!type || !type.isSeoEnabled) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold text-white sm:text-5xl">
                {type.pageTitle || type.name}
              </h1>
              {type.description && (
                <p className="mt-6 text-lg text-slate-300">
                  {type.description}
                </p>
              )}
              <div className="mt-10 flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/quote">
                    견적 요청하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              {type.pageDescription ? (
                <div className="rounded-xl bg-white p-8 shadow-sm">
                  <div className="prose prose-slate max-w-none">
                    <div className="whitespace-pre-wrap">
                      {type.pageDescription}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-white p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {type.name} 특징
                  </h2>
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                      <span className="text-slate-600">
                        우수한 단열 성능으로 에너지 절감
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                      <span className="text-slate-600">
                        다양한 규격 맞춤 제작 가능
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                      <span className="text-slate-600">
                        KS 인증 고품질 제품
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                      <span className="text-slate-600">
                        전국 어디든 빠른 배송
                      </span>
                    </li>
                  </ul>
                </div>
              )}

              {/* CTA */}
              <div className="mt-12 rounded-xl bg-primary-600 p-8 text-center">
                <h2 className="text-2xl font-bold text-white">
                  {type.name} 견적이 필요하신가요?
                </h2>
                <p className="mt-2 text-primary-100">
                  (주)성원기업사에서 합리적인 가격으로 제공합니다.
                </p>
                <Button
                  size="lg"
                  asChild
                  className="mt-6 bg-white text-primary-600 hover:bg-primary-50"
                >
                  <Link href="/quote">무료 견적 받기</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
