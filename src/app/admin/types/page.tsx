import Link from "next/link";
import { Plus, Edit } from "lucide-react";
import prisma from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { DeleteContentButton } from "@/components/admin/delete-content-button";

async function getTypes() {
  const types = await prisma.insulationType.findMany({
    orderBy: { name: "asc" },
  });
  return types;
}

export default async function AdminTypesPage() {
  const types = await getTypes();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            단열재 종류 관리
          </h1>
          <p className="mt-1 text-slate-600">총 {types.length}건</p>
        </div>
        <Button asChild>
          <Link href="/admin/types/new">
            <Plus className="mr-2 h-4 w-4" />새 단열재 추가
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
                이름
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                슬러그
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                SEO
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
                관리
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {types.length > 0 ? (
              types.map((type) => (
                <tr key={type.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                    #{type.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">
                      {type.name}
                    </div>
                    {type.description && (
                      <div className="mt-1 line-clamp-1 text-sm text-slate-500">
                        {type.description}
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                    {type.slug || "-"}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                        type.isSeoEnabled
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {type.isSeoEnabled ? "활성" : "비활성"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/types/${type.id}/edit`}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        title="수정"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <DeleteContentButton
                        contentId={type.id}
                        contentType="types"
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-12 text-center text-sm text-slate-500"
                >
                  등록된 단열재 종류가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
