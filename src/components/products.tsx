import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    name: "CR",
    fullName: "Chloroprene Rubber",
    description:
      "네오프렌 기반 발포 고무 단열재. 폐쇄기포 구조로 우수한 단열성과 방습성을 발휘하며, 냉/온수 배관 및 공조 설비에 최적화되어 있습니다.",
    specs: ["내열: -40~110C", "방습/결로 방지", "난연 처리 가능"],
    slug: "cr",
  },
  {
    name: "NBR",
    fullName: "Nitrile Butadiene Rubber",
    description:
      "우수한 내유성과 내화학성을 갖춘 범용 고무 단열재. 가격 대비 성능이 뛰어나 건축/산업 전반에서 가장 널리 사용됩니다.",
    specs: ["내유성/내화학성", "범용 고무 단열재", "경제적"],
    slug: "nbr",
  },
  {
    name: "SPONGE",
    fullName: "Flame Retardant Sponge",
    description:
      "난연 처리된 발포 스펀지. 불꽃 확산 억제와 연기 최소화로 안전성이 높으며, 가볍고 유연하여 다양한 형태로 가공 가능합니다.",
    specs: ["난연 처리", "흡음/충격 흡수", "유연한 가공성"],
    slug: "sponge",
  },
  {
    name: "CERAMIC PAPER",
    fullName: "Ceramic Fiber Paper",
    description:
      "고순도 알루미나/실리카 기반 세라믹 섬유 단열재. 최대 1,600도 이상의 초고온에서도 안정적인 성능을 유지합니다.",
    specs: ["내열: ~1,600C", "초경량", "낮은 열전도율"],
    slug: "ceramic-paper",
  },
  {
    name: "INSULATION",
    fullName: "General Insulation",
    description:
      "건축 및 산업 설비용 범용 단열/보온/보냉 재료. 사용 환경에 따라 최적의 소재와 규격을 제안해 드립니다.",
    specs: ["다목적 단열재", "맞춤 규격", "에너지 절감"],
    slug: "insulation",
  },
  {
    name: "MICA",
    fullName: "Mica Insulation",
    description:
      "천연 운모 기반 절연/단열재. 높은 내열성과 전기 절연성을 동시에 갖추어 고전압/고온 환경에 적합합니다.",
    specs: ["내열: ~1,000C", "전기 절연", "불연성"],
    slug: "mica",
  },
];

export function Products() {
  return (
    <section id="products" className="bg-transparent py-8 md:py-12">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-600">
            Products
          </p>
          <h2 className="mt-2 md:mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            취급 제품
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            다양한 산업 환경에 최적화된 6종의 단열 소재를 취급합니다.
          </p>
        </div>

        <div className="mx-auto mt-8 md:mt-12 grid max-w-6xl gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.name}
              href={`/insulation/${product.slug}`}
              className="group flex flex-col rounded-xl border border-slate-200/50 bg-white/50 backdrop-blur-sm p-6 transition-all hover:bg-white/80 hover:shadow-md"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-bold text-slate-900">
                  {product.name}
                </h3>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-primary-600" />
              </div>
              <p className="mt-1 text-xs text-slate-400">{product.fullName}</p>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="rounded bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>

        <div className="mt-8 md:mt-10 text-center">
          <Button size="lg" asChild className="gap-2">
            <Link href="/quote">
              제품 견적 문의
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
