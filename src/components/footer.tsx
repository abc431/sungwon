import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-slate-900">
      <div className="container py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Company Info */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <span className="text-lg font-bold text-white">{COMPANY.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              1994년 설립. 보일러 단열재 전문 가공업체로서 CR, NBR,
              SPONGE, CERAMIC PAPER, INSULATION, MICA 등 다양한 산업용
              단열재를 맞춤 가공합니다.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              바로가기
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "회사소개", href: "#about" },
                { label: "제품안내", href: "#products" },
                { label: "공지사항", href: "/notices" },
                { label: "뉴스", href: "/news" },
                { label: "견적문의", href: "/quote" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="rounded-sm text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              연락처
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div>
                  <p>대표전화: {COMPANY.phone}</p>
                  <p>팩스: {COMPANY.fax}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{COMPANY.email}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 md:flex-row">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            사업자등록번호: {COMPANY.bizNumber} | 대표: {COMPANY.ceo}
          </p>
        </div>
      </div>
    </footer>
  );
}
