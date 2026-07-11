import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Products } from "@/components/products";
import { NewsSection } from "@/components/news-section";
import { QuoteCTA } from "@/components/quote-cta";
import { Footer } from "@/components/footer";
import { getLatestContent } from "@/lib/data/content";

// Docker 빌드 시 DB가 없어 빌드타임 프리렌더 불가 — 요청 시 렌더하되
// 데이터는 unstable_cache(1시간 + revalidateTag)로 캐시된다.
export const dynamic = "force-dynamic";

async function getHomeData() {
  try {
    const [news, notices] = await Promise.all([
      getLatestContent("news", 5),
      getLatestContent("notices", 5),
    ]);

    return { news, notices };
  } catch (error) {
    console.error("Failed to fetch home data:", error);
    return { news: [], notices: [] };
  }
}

export default async function HomePage() {
  const { news, notices } = await getHomeData();

  return (
    <div className="relative min-h-screen bg-slate-50">
      <Header />
      <main>
        <Hero />
        <Features />
        <Products />
        <NewsSection news={news} notices={notices} />
        <QuoteCTA />
      </main>
      <Footer />
    </div>
  );
}
