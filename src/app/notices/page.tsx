import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { formatDateShort } from "@/lib/utils";
import prisma from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "공지사항",
  description: "(주)성원기업사의 공지사항을 확인하세요.",
  alternates: {
    canonical: "/notices",
  },
  openGraph: {
    title: "공지사항 | (주)성원기업사",
    description: "(주)성원기업사의 공지사항을 확인하세요.",
    url: "/notices",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 3600;

async function getNotices() {
  try {
    const notices = await prisma.notice.findMany({
      orderBy: { date: "desc" },
    });
    return notices;
  } catch (error) {
    console.error("Failed to fetch notices:", error);
    return [];
  }
}

export default async function NoticesPage() {
  const notices = await getNotices();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 pt-24">
        <div className="container py-12">
          {/* Breadcrumb */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" />
            홈으로
          </Link>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">공지사항</h1>
          <p className="mt-2 text-slate-600">
            (주)성원기업사의 공지사항을 확인하세요.
          </p>

          {/* Notices List */}
          <div className="mt-8">
            {notices.length > 0 ? (
              <div className="divide-y divide-slate-200 rounded-xl bg-white shadow-sm">
                {notices.map((item) => (
                  <Link
                    key={item.id}
                    href={`/notices/${item.id}`}
                    className="flex items-center justify-between px-6 py-5 transition-colors hover:bg-slate-50"
                  >
                    <div className="flex-1">
                      <h2 className="font-medium text-slate-900">
                        {item.title}
                      </h2>
                      {item.content && (
                        <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                          {item.content}
                        </p>
                      )}
                    </div>
                    <span className="ml-4 shrink-0 text-sm text-slate-400">
                      {formatDateShort(item.date)}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-white py-16 text-center shadow-sm">
                <p className="text-slate-500">등록된 공지사항이 없습니다.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
