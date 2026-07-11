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

  // Dynamic pages - News
  const news = await getContentList("news");

  const newsPages: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${baseUrl}/news/${item.id}`,
    lastModified: item.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // Dynamic pages - Notices
  const notices = await getContentList("notices");

  const noticePages: MetadataRoute.Sitemap = notices.map((item) => ({
    url: `${baseUrl}/notices/${item.id}`,
    lastModified: item.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // Dynamic pages - SEO pages for insulation types
  const insulationTypes = (await getInsulationTypes()).filter(
    (type) => type.isSeoEnabled && type.slug,
  );

  const seoPages: MetadataRoute.Sitemap = insulationTypes.map((type) => ({
    url: `${baseUrl}/insulation/${type.slug}`,
    lastModified: type.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...newsPages, ...noticePages, ...seoPages];
}
