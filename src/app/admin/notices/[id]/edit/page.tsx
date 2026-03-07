import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import prisma from "@/lib/prisma";
import { ContentForm } from "@/components/admin/content-form";

interface Props {
  params: Promise<{ id: string }>;
}

async function getNotice(id: string) {
  const notice = await prisma.notice.findUnique({
    where: { id: parseInt(id, 10) },
  });
  return notice;
}

export default async function EditNoticePage({ params }: Props) {
  const { id } = await params;
  const notice = await getNotice(id);

  if (!notice) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/notices"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
      >
        <ArrowLeft className="h-4 w-4" />
        공지사항 목록
      </Link>

      <div className="mt-6 rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">공지사항 수정</h1>
        <div className="mt-8">
          <ContentForm
            contentType="notices"
            initialData={{
              id: notice.id,
              title: notice.title,
              content: notice.content,
              date: notice.date.toISOString().split("T")[0],
            }}
          />
        </div>
      </div>
    </div>
  );
}
