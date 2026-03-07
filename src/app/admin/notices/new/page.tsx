import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ContentForm } from "@/components/admin/content-form";

export default function NewNoticePage() {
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
        <h1 className="text-2xl font-bold text-slate-900">새 공지사항 작성</h1>
        <div className="mt-8">
          <ContentForm contentType="notices" />
        </div>
      </div>
    </div>
  );
}
