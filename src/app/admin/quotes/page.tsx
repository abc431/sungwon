import Link from "next/link";
import { Eye, Download } from "lucide-react";
import prisma from "@/lib/prisma";
import { formatDateShort } from "@/lib/utils";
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
import { QuoteStatusSelect } from "@/components/admin/quote-status-select";
import { DeleteButton } from "@/components/admin/delete-button";

async function getQuotes() {
  const quotes = await prisma.quote.findMany({
    orderBy: { createdAt: "desc" },
    include: { insulationType: true },
  });
  return quotes;
}

export default async function AdminQuotesPage() {
  const quotes = await getQuotes();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">견적 요청 관리</h1>
          <p className="mt-1 text-slate-600">총 {quotes.length}건</p>
        </div>
      </div>

      <Card className="mt-8 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <tr>
                <TableHead>ID</TableHead>
                <TableHead>회사명</TableHead>
                <TableHead>담당자</TableHead>
                <TableHead>연락처</TableHead>
                <TableHead>단열재</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>일시</TableHead>
                <TableHead align="right">관리</TableHead>
              </tr>
            </TableHeader>
            <TableBody>
              {quotes.length > 0 ? (
                quotes.map((quote) => (
                  <TableRow key={quote.id}>
                    <TableCell className="text-slate-500">
                      #{quote.id}
                    </TableCell>
                    <TableCell className="font-medium text-slate-900">
                      {quote.companyName}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {quote.contactPerson}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      <div>{quote.phone}</div>
                      <div className="text-xs text-slate-400">
                        {quote.email}
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {quote.insulationType?.name || "-"}
                    </TableCell>
                    <TableCell>
                      <QuoteStatusSelect
                        quoteId={quote.id}
                        currentStatus={quote.status}
                      />
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {formatDateShort(quote.createdAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/quotes/${quote.id}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                          title="상세보기"
                          aria-label="상세보기"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        {quote.filePath && (
                          <a
                            href={quote.filePath}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                            title="첨부파일"
                            aria-label="첨부파일 다운로드"
                          >
                            <Download className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                        <DeleteButton
                          endpoint={`/api/admin/quotes/${quote.id}`}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableEmpty colSpan={8}>견적 요청이 없습니다.</TableEmpty>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
