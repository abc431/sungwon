import Link from "next/link";
import { Eye, Download, Trash2 } from "lucide-react";
import prisma from "@/lib/prisma";
import { formatDateShort } from "@/lib/utils";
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

      <div className="mt-8 overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  회사명
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  담당자
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  연락처
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  단열재
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  상태
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  일시
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
                  관리
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {quotes.length > 0 ? (
                quotes.map((quote) => (
                  <tr key={quote.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                      #{quote.id}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
                      {quote.companyName}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {quote.contactPerson}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      <div>{quote.phone}</div>
                      <div className="text-xs text-slate-400">
                        {quote.email}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {quote.insulationType?.name || "-"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <QuoteStatusSelect
                        quoteId={quote.id}
                        currentStatus={quote.status}
                      />
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {formatDateShort(quote.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/quotes/${quote.id}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                          title="상세보기"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        {quote.filePath && (
                          <a
                            href={quote.filePath}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                            title="첨부파일"
                          >
                            <Download className="h-4 w-4" />
                          </a>
                        )}
                        <DeleteButton
                          endpoint={`/api/admin/quotes/${quote.id}`}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    견적 요청이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
