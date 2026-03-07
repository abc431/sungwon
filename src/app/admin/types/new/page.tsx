import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TypeForm } from "@/components/admin/type-form";

export default function NewTypePage() {
  return (
    <div>
      <Link
        href="/admin/types"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
      >
        <ArrowLeft className="h-4 w-4" />
        단열재 종류 목록
      </Link>

      <div className="mt-6 rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">
          새 단열재 종류 추가
        </h1>
        <div className="mt-8">
          <TypeForm />
        </div>
      </div>
    </div>
  );
}
