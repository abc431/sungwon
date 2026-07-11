import Link from "next/link";
import { Plus, Edit } from "lucide-react";
import prisma from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableEmpty,
} from "@/components/ui/table";
import { DeleteButton } from "@/components/admin/delete-button";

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

      <Card className="mt-8 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <tr>
                <TableHead>ID</TableHead>
                <TableHead>이름</TableHead>
                <TableHead>슬러그</TableHead>
                <TableHead>SEO</TableHead>
                <TableHead align="right">관리</TableHead>
              </tr>
            </TableHeader>
            <TableBody>
              {types.length > 0 ? (
                types.map((type) => (
                  <TableRow key={type.id}>
                    <TableCell className="text-slate-500">
                      #{type.id}
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      <div className="text-sm font-medium text-slate-900">
                        {type.name}
                      </div>
                      {type.description && (
                        <div className="mt-1 line-clamp-1 text-sm text-slate-500">
                          {type.description}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {type.slug || "-"}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                          type.isSeoEnabled
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {type.isSeoEnabled ? "활성" : "비활성"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/types/${type.id}/edit`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                          title="수정"
                          aria-label="수정"
                        >
                          <Edit className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <DeleteButton
                          endpoint={`/api/admin/types/${type.id}`}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableEmpty colSpan={5}>
                  등록된 단열재 종류가 없습니다.
                </TableEmpty>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
