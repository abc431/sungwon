import { FileText, Bell, Newspaper, Package } from "lucide-react";
import prisma from "@/lib/prisma";

async function getDashboardStats() {
  const [quotesCount, noticesCount, newsCount, typesCount, recentQuotes] =
    await Promise.all([
      prisma.quote.count(),
      prisma.notice.count(),
      prisma.news.count(),
      prisma.insulationType.count(),
      prisma.quote.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { insulationType: true },
      }),
    ]);

  const pendingQuotes = await prisma.quote.count({
    where: { status: "pending" },
  });

  return {
    quotesCount,
    noticesCount,
    newsCount,
    typesCount,
    pendingQuotes,
    recentQuotes,
  };
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const cards = [
    {
      name: "견적 요청",
      count: stats.quotesCount,
      pending: stats.pendingQuotes,
      icon: FileText,
      color: "bg-primary-500",
      href: "/admin/quotes",
    },
    {
      name: "공지사항",
      count: stats.noticesCount,
      icon: Bell,
      color: "bg-amber-500",
      href: "/admin/notices",
    },
    {
      name: "뉴스",
      count: stats.newsCount,
      icon: Newspaper,
      color: "bg-green-500",
      href: "/admin/news",
    },
    {
      name: "단열재 종류",
      count: stats.typesCount,
      icon: Package,
      color: "bg-purple-500",
      href: "/admin/types",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">대시보드</h1>
      <p className="mt-1 text-slate-600">
        관리자 대시보드에 오신 것을 환영합니다.
      </p>

      {/* Stats Cards */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <a
            key={card.name}
            href={card.href}
            className="rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-lg ${card.color}`}
              >
                <card.icon className="h-6 w-6 text-white" />
              </div>
              {"pending" in card && card.pending && card.pending > 0 && (
                <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
                  {card.pending} 대기
                </span>
              )}
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {card.count}
            </p>
            <p className="text-sm text-slate-600">{card.name}</p>
          </a>
        ))}
      </div>

      {/* Recent Quotes */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900">최근 견적 요청</h2>
        <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  회사명
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  담당자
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
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stats.recentQuotes.length > 0 ? (
                stats.recentQuotes.map((quote) => (
                  <tr key={quote.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
                      {quote.companyName}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {quote.contactPerson}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {quote.insulationType?.name || "-"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                          quote.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : quote.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {quote.status === "pending"
                          ? "대기"
                          : quote.status === "completed"
                            ? "완료"
                            : quote.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {new Date(quote.createdAt).toLocaleDateString("ko-KR")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-sm text-slate-500"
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
