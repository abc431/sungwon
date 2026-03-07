import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { formatDate } from "@/lib/utils";
import prisma from "@/lib/prisma";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const news = await prisma.news.findUnique({
    where: { id: parseInt(id, 10) },
  });

  if (!news) {
    return {
      title: "뉴스를 찾을 수 없습니다",
    };
  }

  const pageUrl = `/news/${id}`;

  return {
    title: news.title,
    description: news.content?.slice(0, 160) || undefined,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: news.title,
      description: news.content?.slice(0, 160) || undefined,
      url: pageUrl,
    },
  };
}

export const revalidate = 3600;

async function getNewsById(id: string) {
  try {
    const news = await prisma.news.findUnique({
      where: { id: parseInt(id, 10) },
    });
    return news;
  } catch (error) {
    console.error("Failed to fetch news:", error);
    return null;
  }
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params;
  const news = await getNewsById(id);

  if (!news) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 pt-24">
        <div className="container py-12">
          {/* Breadcrumb */}
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" />
            뉴스 목록
          </Link>

          <article className="mt-6 rounded-xl bg-white p-8 shadow-sm">
            <header className="border-b border-slate-200 pb-6">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {news.title}
              </h1>
              <time className="mt-2 block text-sm text-slate-500">
                {formatDate(news.date)}
              </time>
            </header>

            <div className="prose prose-slate mt-8 max-w-none">
              {news.content ? (
                <div className="whitespace-pre-wrap">{news.content}</div>
              ) : (
                <p className="text-slate-500">내용이 없습니다.</p>
              )}
            </div>
          </article>

          {/* Back button */}
          <div className="mt-8">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              <ArrowLeft className="h-4 w-4" />
              목록으로 돌아가기
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
