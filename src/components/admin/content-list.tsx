import Link from "next/link";
import { Plus, Edit } from "lucide-react";
import { formatDateShort } from "@/lib/utils";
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

      <Card className="mt-8 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <tr>
                <TableHead>ID</TableHead>
                <TableHead>제목</TableHead>
                <TableHead>날짜</TableHead>
                <TableHead align="right">관리</TableHead>
              </tr>
            </TableHeader>
            <TableBody>
              {items.length > 0 ? (
                items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="text-slate-500">
                      #{item.id}
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      <div className="text-sm font-medium text-slate-900">
                        {item.title}
                      </div>
                      {item.content && (
                        <div className="mt-1 line-clamp-1 text-sm text-slate-500">
                          {item.content}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {formatDateShort(item.date)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`${config.adminPath}/${item.id}/edit`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                          title="수정"
                          aria-label="수정"
                        >
                          <Edit className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <DeleteButton
                          endpoint={`/api/admin/${config.key}/${item.id}`}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableEmpty colSpan={4}>{labels.empty}</TableEmpty>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
