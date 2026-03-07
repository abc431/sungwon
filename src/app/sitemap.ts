import { MetadataRoute } from "next";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.sungwonweb.com";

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
  const news = await prisma.news.findMany({
    select: { id: true, updatedAt: true },
  });

  const newsPages: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${baseUrl}/news/${item.id}`,
    lastModified: item.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // Dynamic pages - Notices
  const notices = await prisma.notice.findMany({
    select: { id: true, updatedAt: true },
  });

  const noticePages: MetadataRoute.Sitemap = notices.map((item) => ({
    url: `${baseUrl}/notices/${item.id}`,
    lastModified: item.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // Dynamic pages - SEO pages for insulation types
  const insulationTypes = await prisma.insulationType.findMany({
    where: { isSeoEnabled: true, slug: { not: null } },
    select: { slug: true, updatedAt: true },
  });

  const seoPages: MetadataRoute.Sitemap = insulationTypes.map((type) => ({
    url: `${baseUrl}/insulation/${type.slug}`,
    lastModified: type.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...newsPages, ...noticePages, ...seoPages];
}
