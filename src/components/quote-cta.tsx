import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/constants";

export function QuoteCTA() {
  return (
    <section className="relative overflow-hidden bg-transparent py-8 md:py-12">
      <div className="container relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            견적이 필요하신가요?
          </h2>
          <p className="mt-3 md:mt-4 text-sm md:text-base text-slate-600">
            도면이나 사양서를 첨부해 주시면 24시간 내에 정확한 견적을
            회신드립니다.
          </p>

          <div className="mt-8 md:mt-10 flex flex-col items-center justify-center gap-3 md:gap-4 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="gap-2"
            >
              <Link href="/quote">
                온라인 견적 요청
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="gap-2 border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            >
              <a href={`tel:${COMPANY.phone}`}>
                <Phone className="h-4 w-4" />
                전화 문의
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
