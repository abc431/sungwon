import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import prisma from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { QuoteStatusSelect } from "@/components/admin/quote-status-select";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AdminQuoteDetailPage({ params }: Props) {
  const { id } = await params;
  const quoteId = Number(id);
  if (!Number.isInteger(quoteId)) {
    notFound();
  }

  const quote = await prisma.quote.findUnique({
    where: { id: quoteId },
    include: { insulationType: true },
  });

  if (!quote) {
    notFound();
  }

  const specs = [
    { label: "두께", value: quote.thickness },
    { label: "폭", value: quote.width },
    { label: "높이", value: quote.height },
  ].filter((spec) => spec.value);

  return (
    <div>
      <Link
        href="/admin/quotes"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
      >
        <ArrowLeft className="h-4 w-4" />
        견적 목록으로
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            견적 요청 #{quote.id}
          </h1>
          <p className="mt-1 text-slate-600">
            {formatDate(quote.createdAt)} 접수
          </p>
        </div>
        <QuoteStatusSelect quoteId={quote.id} currentStatus={quote.status} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">고객 정보</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-slate-500">회사명</dt>
              <dd className="font-medium text-slate-900">
                {quote.companyName}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-slate-500">담당자</dt>
              <dd className="text-slate-900">{quote.contactPerson}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-slate-500">연락처</dt>
              <dd className="text-slate-900">
                <a href={`tel:${quote.phone}`} className="hover:text-primary-600">
                  {quote.phone}
                </a>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-slate-500">이메일</dt>
              <dd className="text-slate-900">
                <a
                  href={`mailto:${quote.email}`}
                  className="hover:text-primary-600"
                >
                  {quote.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">요청 사양</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-slate-500">단열재</dt>
              <dd className="text-slate-900">
                {quote.insulationType?.name || "-"}
              </dd>
            </div>
            {specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">{spec.label}</dt>
                <dd className="text-slate-900">{spec.value}</dd>
              </div>
            ))}
            {quote.filePath && (
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">첨부파일</dt>
                <dd>
                  <a
                    href={quote.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary-600 hover:text-primary-700"
                  >
                    <Download className="h-4 w-4" />
                    다운로드
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">문의 내용</h2>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
            {quote.comment || "문의 내용이 없습니다."}
          </p>
        </div>
      </div>
    </div>
  );
}
