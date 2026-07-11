import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = process.env.ADMIN_PASSWORD || "changeme123";
  const hashedPassword = await bcrypt.hash(adminPassword, 12);

  const adminUsername = process.env.ADMIN_USERNAME || "abc431q";

  // Try to find existing admin and update, or create new
  const existingAdmin = await prisma.admin.findFirst();
  if (existingAdmin) {
    await prisma.admin.update({
      where: { id: existingAdmin.id },
      data: {
        username: adminUsername,
        passwordHash: hashedPassword,
      },
    });
  } else {
    await prisma.admin.create({
      data: {
        username: adminUsername,
        passwordHash: hashedPassword,
      },
    });
  }
  console.log(`Admin user created: ${adminUsername}`);

  // Create insulation types (real data from production)
  const insulationTypes = [
    {
      name: "CR",
      slug: "cr",
      description:
        "네오프렌(Chloroprene Rubber) 기반 발포 고무 단열재로, 폐쇄기포 구조 덕분에 우수한 단열성과 방습성을 발휘합니다. 냉/온수 배관, 냉동/냉장 설비, 공조 덕트 등에서 결로 방지와 에너지 절감 효과가 뛰어나 산업/건축 설비 전반에 활용됩니다.",
      isSeoEnabled: true,
      metaTitle: "CR 단열재 전문 가공 | (주)성원기업사",
      metaDescription:
        "CR 단열재 전문 가공 서비스. 30년 경험의 (주)성원기업사에서 고품질 CR 단열재를 맞춤 제작해드립니다.",
      seoKeywords: "CR,단열재,보일러,가공,(주)성원기업사,견적,맞춤제작",
      pageTitle: "CR 단열재 전문 가공",
      pageDescription:
        "30년 전문 경험을 바탕으로 한 고품질 CR 단열재 가공 서비스를 제공합니다. 보일러 시설에 최적화된 CR 소재로 에너지 효율을 극대화합니다.",
    },
    {
      name: "NBR",
      slug: "nbr",
      description:
        "NBR(Nitrile Butadiene Rubber) 기반 발포 고무 단열재로, 우수한 내유성과 내화학성을 갖추고 있으며 폐쇄기포 구조로 단열/방습 성능이 뛰어납니다. 가격 대비 성능이 좋아 건축/산업 전반에서 가장 널리 사용되는 범용 고무 단열재입니다.",
      isSeoEnabled: true,
      metaTitle: "NBR 단열재 전문 가공 | (주)성원기업사",
      metaDescription:
        "NBR 단열재 전문 가공 서비스. 30년 경험의 (주)성원기업사에서 고품질 NBR 단열재를 맞춤 제작해드립니다.",
      seoKeywords: "NBR,고무,단열재,보일러,가공,(주)성원기업사,견적",
      pageTitle: "NBR 단열재 전문 가공",
      pageDescription:
        "30년 전문 경험을 바탕으로 한 고품질 NBR 고무 단열재 가공 서비스를 제공합니다. 우수한 내유성과 내열성을 자랑하는 NBR 소재입니다.",
    },
    {
      name: "SPONGE",
      slug: "sponge",
      description:
        "난연 처리를 거친 발포 스펀지로, 화재 발생 시 불꽃 확산을 억제하고 연기 발생을 최소화하여 안전성을 높입니다. 가볍고 유연하며 가공성이 뛰어나 다양한 형태로 제작 가능하며, 흡음성과 충격 흡수력이 우수합니다.",
      isSeoEnabled: true,
      metaTitle: "SPONGE 단열재 전문 가공 | (주)성원기업사",
      metaDescription:
        "SPONGE 단열재 전문 가공 서비스. 30년 경험의 (주)성원기업사에서 고품질 SPONGE 단열재를 맞춤 제작해드립니다.",
      seoKeywords: "SPONGE,스펀지,단열재,보일러,가공,(주)성원기업사,견적",
      pageTitle: "SPONGE 단열재 전문 가공",
      pageDescription:
        "30년 전문 경험을 바탕으로 한 고품질 SPONGE 단열재 가공 서비스를 제공합니다. 유연성과 내구성이 뛰어난 스펀지 소재로 맞춤 제작합니다.",
    },
    {
      name: "CERAMIC PAPER",
      slug: "ceramic-paper",
      description:
        "고순도 알루미나/실리카 기반의 세라믹 섬유를 압축 가공해 만든 내열 단열재로, 얇고 가벼우면서도 고온에 견딜 수 있습니다. 최대 1,260~1,600도 이상의 고온에서도 안정적인 성능을 유지하며, 열전도율이 낮아 에너지 손실을 최소화합니다.",
      isSeoEnabled: true,
      metaTitle: "CERAMIC PAPER 단열재 전문 가공 | (주)성원기업사",
      metaDescription:
        "CERAMIC PAPER 단열재 전문 가공 서비스. 30년 경험의 (주)성원기업사에서 고품질 CERAMIC PAPER 단열재를 맞춤 제작해드립니다.",
      seoKeywords: "CERAMIC,세라믹,페이퍼,단열재,고온,내화,(주)성원기업사",
      pageTitle: "CERAMIC PAPER 단열재 전문 가공",
      pageDescription:
        "30년 전문 경험을 바탕으로 한 고품질 CERAMIC PAPER 단열재 가공 서비스를 제공합니다. 고온 환경에서 탁월한 내화성능을 발휘합니다.",
    },
    {
      name: "INSULATION",
      slug: "insulation",
      description:
        "건축 및 산업 설비에서 열 손실을 줄이고 에너지 효율을 높이기 위해 사용되는 단열/보온/보냉 재료를 통칭합니다. 종류에 따라 고무계 발포 단열재(NBR, CR), 유리섬유/암면, 발포 플라스틱, 세라믹 섬유 등으로 구분됩니다.",
      isSeoEnabled: true,
      metaTitle: "INSULATION 단열재 전문 가공 | (주)성원기업사",
      metaDescription:
        "INSULATION 단열재 전문 가공 서비스. 30년 경험의 (주)성원기업사에서 고품질 INSULATION 단열재를 맞춤 제작해드립니다.",
      seoKeywords: "INSULATION,단열재,보일러,가공,(주)성원기업사,견적",
      pageTitle: "INSULATION 단열재 전문 가공",
      pageDescription:
        "30년 전문 경험을 바탕으로 한 고품질 INSULATION 단열재 가공 서비스를 제공합니다. 다양한 보일러 시설에 최적화된 범용 단열재입니다.",
    },
    {
      name: "MICA",
      slug: "mica",
      description:
        "천연 운모(Mica)를 얇게 가공하거나 분말을 압축해 만든 절연/단열재로, 높은 내열성과 전기 절연성을 동시에 갖춘 소재입니다. 최대 1,000도 이상의 고온에서도 안정적인 성능을 유지하며, 불연성이 뛰어나 화재 안전성이 요구되는 환경에 적합합니다.",
      isSeoEnabled: true,
      metaTitle: "MICA 단열재 전문 가공 | (주)성원기업사",
      metaDescription:
        "MICA 단열재 전문 가공 서비스. 30년 경험의 (주)성원기업사에서 고품질 MICA 단열재를 맞춤 제작해드립니다.",
      seoKeywords: "MICA,마이카,단열재,고온,내열,(주)성원기업사",
      pageTitle: "MICA 단열재 전문 가공",
      pageDescription:
        "30년 전문 경험을 바탕으로 한 고품질 MICA 단열재 가공 서비스를 제공합니다. 뛰어난 내열성과 전기절연성을 자랑하는 마이카 소재입니다.",
    },
  ];

  for (const type of insulationTypes) {
    await prisma.insulationType.upsert({
      where: { slug: type.slug },
      update: type,
      create: type,
    });
  }
  console.log(`Created ${insulationTypes.length} insulation types`);

  // Create "etc" type without SEO
  await prisma.insulationType.upsert({
    where: { slug: "etc" },
    update: {},
    create: {
      name: "기타",
      slug: "etc",
      isSeoEnabled: false,
    },
  });

  // Real notice from production
  const notices = [
    {
      title: "(주)성원기업사 공식 홈페이지 오픈 안내",
      type: "일반",
      content:
        "안녕하세요, (주)성원기업사입니다.\n\n고객 여러분께 보다 정확하고 빠른 정보를 제공하기 위해 공식 홈페이지를 새롭게 오픈했습니다. 보일러 단열재 전문 가공업체로서 축적된 기술력과 다양한 납품 사례를 편리하게 확인하시고, 온라인으로 간편하게 견적을 요청하실 수 있습니다.\n\n주요 내용\n- 오픈 일시: 2025년 9월 7일(일)\n- 제품/서비스 소개 및 단열재 자료 열람\n- 온라인 견적 요청 (파일 첨부, 상세 스펙 입력 가능)\n- 최신 공지사항 및 업계 뉴스 제공\n- 접속 주소: https://sungwonweb.com\n\n이용 안내\n- 상단 메뉴에서 회사소개 / 공지사항 / 업계 뉴스 / 견적 요청 순으로 손쉽게 이동하실 수 있습니다.\n- 도면/사양서 파일이 있으시면 견적 요청 페이지에서 첨부해주세요. 담당자가 확인 후 신속히 회신드립니다.\n\n앞으로도 고객 만족을 최우선으로, 더 유익한 콘텐츠와 안정적인 서비스를 제공하겠습니다.\n감사합니다.\n\n(주)성원기업사 드림",
      date: new Date("2025-09-07"),
    },
  ];

  // 자연 유니크 키가 없어 count 가드로 멱등성 확보 (재실행 시 중복 생성 방지)
  if ((await prisma.notice.count()) === 0) {
    await prisma.notice.createMany({ data: notices });
    console.log(`Created ${notices.length} notices`);
  } else {
    console.log("Notices already exist, skipping");
  }

  // Real news from production
  const newsItems = [
    {
      title: "친환경 보일러 수요 확대, 단열재 산업에 새로운 기회",
      type: "정책",
      content:
        "2025년 들어 정부의 탄소중립 정책 강화와 함께 친환경 콘덴싱 보일러 교체 수요가 급격히 늘고 있습니다. 환경부는 올해 말까지 약 30만 대의 노후 보일러를 친환경 제품으로 교체하는 지원 사업을 추진 중이며, 이에 따라 보일러 성능과 직결되는 고효율 단열재 시장도 주목받고 있습니다.\n\n업계 관계자는 \"보일러 교체 수요가 늘면서 고성능 단열재 적용 범위가 확대되고 있다\"며 \"특히 에너지 손실을 최소화할 수 있는 세라믹 섬유 및 고밀도 패널 제품의 문의가 증가하고 있다\"고 전했습니다.\n\n전문가들은 향후 보일러 제조업체와 단열재 가공업체 간 협업이 강화될 것으로 전망하며, 친환경/고효율 자재를 확보한 기업이 시장 선점을 할 것으로 내다보고 있습니다.",
      date: new Date("2025-09-08"),
    },
    {
      title: "건축/산업용 단열재, 친환경 정책/화재안전 대응 본격화",
      type: "정책",
      content:
        "화학경제연구원이 주최한 제12회 건축/산업용 단열재 기술세미나에서 단열재 산업의 새로운 방향성이 논의되었습니다. 이번 세미나의 핵심 키워드는 탄소중립, 친환경 저 GWP(지구온난화지수) 전환, 그리고 화재안전 강화였습니다.\n\n주요 발표 내용:\n- 무기 소재 단열재의 시장 비중이 약 38%까지 확대\n- 친환경 정책에 따른 차세대 단열재 전환 기술 개발\n- 건축/산업용 단열재 화재안전 평가기술 공유\n\n이번 세미나는 단열재 산업이 환경 규제와 안전성을 동시에 강화하며, 미래 지향적인 기술로 빠르게 전환하고 있음을 보여주는 중요한 자리였습니다.",
      date: new Date("2025-04-04"),
    },
  ];

  if ((await prisma.news.count()) === 0) {
    await prisma.news.createMany({ data: newsItems });
    console.log(`Created ${newsItems.length} news items`);
  } else {
    console.log("News already exist, skipping");
  }

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
