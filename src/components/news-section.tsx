import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDateShort } from "@/lib/utils";
import type { News, Notice } from "@/types";

interface NewsSectionProps {
  news: News[];
  notices: Notice[];
}

export function NewsSection({ news, notices }: NewsSectionProps) {
  return (
    <section className="bg-transparent py-8 md:py-12">
      <div className="container">
        <div className="grid gap-6 md:gap-8 lg:grid-cols-2 lg:gap-12">
          {/* News */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                뉴스
              </h2>
              <Link
                href="/news"
                className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
              >
                전체보기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ul className="mt-6 divide-y divide-slate-100">
              {news.length > 0 ? (
                news.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/news/${item.id}`}
                      className="flex items-center justify-between py-4 text-sm transition-colors hover:text-primary-600"
                    >
                      <span className="line-clamp-1 flex-1 text-slate-700">
                        {item.title}
                      </span>
                      <span className="ml-4 shrink-0 text-xs text-slate-400">
                        {formatDateShort(item.date)}
                      </span>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="py-8 text-center text-sm text-slate-400">
                  등록된 뉴스가 없습니다.
                </li>
              )}
            </ul>
          </div>

          {/* Notices */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                공지사항
              </h2>
              <Link
                href="/notices"
                className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
              >
                전체보기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ul className="mt-6 divide-y divide-slate-100">
              {notices.length > 0 ? (
                notices.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/notices/${item.id}`}
                      className="flex items-center justify-between py-4 text-sm transition-colors hover:text-primary-600"
                    >
                      <span className="line-clamp-1 flex-1 text-slate-700">
                        {item.title}
                      </span>
                      <span className="ml-4 shrink-0 text-xs text-slate-400">
                        {formatDateShort(item.date)}
                      </span>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="py-8 text-center text-sm text-slate-400">
                  등록된 공지사항이 없습니다.
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
