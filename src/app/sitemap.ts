import { MetadataRoute } from "next";
import { getContentList } from "@/lib/data/content";
import { getInsulationTypes } from "@/lib/data/insulation";
import { COMPANY } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = COMPANY.url;

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/quote`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/notices`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  // DB 장애 시 500 대신 정적 페이지만이라도 노출
  try {
    const [news, notices, allTypes] = await Promise.all([
      getContentList("news"),
      getContentList("notices"),
      getInsulationTypes(),
    ]);

    const newsPages: MetadataRoute.Sitemap = news.map((item) => ({
      url: `${baseUrl}/news/${item.id}`,
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

    const noticePages: MetadataRoute.Sitemap = notices.map((item) => ({
      url: `${baseUrl}/notices/${item.id}`,
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

    const seoPages: MetadataRoute.Sitemap = allTypes
      .filter((type) => type.isSeoEnabled && type.slug)
      .map((type) => ({
        url: `${baseUrl}/insulation/${type.slug}`,
        lastModified: type.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }));

    return [...staticPages, ...newsPages, ...noticePages, ...seoPages];
  } catch (error) {
    console.error("Failed to build dynamic sitemap entries:", error);
    return staticPages;
  }
}
