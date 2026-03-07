import {
  Shield,
  Truck,
  Wrench,
  Award,
  Clock,
  Ruler,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "30년 전문 경험",
    description:
      "1994년부터 축적된 보일러 단열재 가공 전문 기술력으로 최적의 솔루션을 제공합니다.",
  },
  {
    icon: Wrench,
    title: "정밀 맞춤 가공",
    description:
      "도면 기반 맞춤 규격 가공 서비스. 고객 요구사항에 맞는 정밀 절단과 성형을 지원합니다.",
  },
  {
    icon: Shield,
    title: "품질 관리",
    description:
      "엄격한 품질 관리 시스템을 운영하며, 검증된 원자재만을 사용하여 제품을 생산합니다.",
  },
  {
    icon: Ruler,
    title: "다양한 소재",
    description:
      "CR, NBR, SPONGE, CERAMIC PAPER, INSULATION, MICA 등 6종 이상의 소재를 취급합니다.",
  },
  {
    icon: Truck,
    title: "전국 배송",
    description:
      "전국 어디든 신속하고 안전하게 배송해 드립니다. 수도권 익일 배송 가능.",
  },
  {
    icon: Clock,
    title: "빠른 견적",
    description:
      "견적 요청 접수 후 24시간 내 회신. 도면 첨부 시 더욱 정확한 견적을 드립니다.",
  },
];

export function Features() {
  return (
    <section id="about" className="bg-transparent py-8 md:py-12">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-600">
            Why Sungwon
          </p>
          <h2 className="mt-2 md:mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            (주)성원기업사를 선택하는 이유
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            30년간 축적된 전문성과 신뢰를 바탕으로 최고의 단열 솔루션을
            제공합니다.
          </p>
        </div>

        <div className="mx-auto mt-8 md:mt-12 grid max-w-5xl gap-x-8 gap-y-6 md:gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
