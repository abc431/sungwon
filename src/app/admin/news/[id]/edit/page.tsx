import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import prisma from "@/lib/prisma";
import { ContentForm } from "@/components/admin/content-form";

interface Props {
  params: Promise<{ id: string }>;
}

async function getNews(id: string) {
  const news = await prisma.news.findUnique({
    where: { id: parseInt(id, 10) },
  });
  return news;
}

export default async function EditNewsPage({ params }: Props) {
  const { id } = await params;
  const news = await getNews(id);

  if (!news) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/news"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
      >
        <ArrowLeft className="h-4 w-4" />
        뉴스 목록
      </Link>

      <div className="mt-6 rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">뉴스 수정</h1>
        <div className="mt-8">
          <ContentForm
            contentType="news"
            initialData={{
              id: news.id,
              title: news.title,
              content: news.content,
              date: news.date.toISOString().split("T")[0],
            }}
          />
        </div>
      </div>
    </div>
  );
}
