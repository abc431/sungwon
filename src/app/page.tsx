import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Products } from "@/components/products";
import { NewsSection } from "@/components/news-section";
import { QuoteCTA } from "@/components/quote-cta";
import { Footer } from "@/components/footer";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const revalidate = 3600; // Revalidate every hour

async function getHomeData() {
  try {
    const [news, notices] = await Promise.all([
      prisma.news.findMany({
        orderBy: { date: "desc" },
        take: 5,
      }),
      prisma.notice.findMany({
        orderBy: { date: "desc" },
        take: 5,
      }),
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
