import Link from "next/link";
import { Plus, Edit } from "lucide-react";
import { formatDateShort } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/delete-button";
import type { ContentConfig } from "@/lib/content/config";

interface Props {
  config: ContentConfig;
}

export async function AdminContentList({ config }: Props) {
  const items = await config.findMany();
  const { labels } = config;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {labels.adminTitle}
          </h1>
          <p className="mt-1 text-slate-600">총 {items.length}건</p>
        </div>
        <Button asChild>
          <Link href={`${config.adminPath}/new`}>
            <Plus className="mr-2 h-4 w-4" />
            {labels.createButton}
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
            {items.length > 0 ? (
              items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                    #{item.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">
                      {item.title}
                    </div>
                    {item.content && (
                      <div className="mt-1 line-clamp-1 text-sm text-slate-500">
                        {item.content}
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                    {formatDateShort(item.date)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`${config.adminPath}/${item.id}/edit`}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        title="수정"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <DeleteButton
                        endpoint={`/api/admin/${config.key}/${item.id}`}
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
                  {labels.empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
