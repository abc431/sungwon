import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";
import prisma from "@/lib/prisma";
import { formatDateShort } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DeleteContentButton } from "@/components/admin/delete-content-button";

async function getNotices() {
  const notices = await prisma.notice.findMany({
    orderBy: { date: "desc" },
  });
  return notices;
}

export default async function AdminNoticesPage() {
  const notices = await getNotices();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">공지사항 관리</h1>
          <p className="mt-1 text-slate-600">총 {notices.length}건</p>
        </div>
        <Button asChild>
          <Link href="/admin/notices/new">
            <Plus className="mr-2 h-4 w-4" />새 공지 작성
          </Link>
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                제목
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                날짜
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
                관리
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {notices.length > 0 ? (
              notices.map((notice) => (
                <tr key={notice.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                    #{notice.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">
                      {notice.title}
                    </div>
                    {notice.content && (
                      <div className="mt-1 line-clamp-1 text-sm text-slate-500">
                        {notice.content}
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                    {formatDateShort(notice.date)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/notices/${notice.id}/edit`}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        title="수정"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <DeleteContentButton
                        contentId={notice.id}
                        contentType="notices"
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-12 text-center text-sm text-slate-500"
                >
                  등록된 공지사항이 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
