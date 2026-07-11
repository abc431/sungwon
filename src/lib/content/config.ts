import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import type { ContentInput } from "@/lib/schemas/content";
import { toContentData } from "@/lib/schemas/content";

export type ContentKey = "news" | "notices";

export interface ContentRecord {
  id: number;
  title: string;
  content: string | null;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContentLabels {
  singular: string;
  listTitle: string;
  listDescription: string;
  metaDescription: string;
  empty: string;
  notFoundTitle: string;
  backToList: string;
  adminTitle: string;
  createButton: string;
}

export interface ContentConfig {
  key: ContentKey;
  tag: ContentKey;
  publicPath: string;
  adminPath: string;
  labels: ContentLabels;
  findMany(): Promise<ContentRecord[]>;
  findById(id: number): Promise<ContentRecord | null>;
  create(input: ContentInput): Promise<ContentRecord>;
  update(id: number, input: ContentInput): Promise<ContentRecord>;
  remove(id: number): Promise<void>;
}

export const contentConfig: Record<ContentKey, ContentConfig> = {
  news: {
    key: "news",
    tag: "news",
    publicPath: "/news",
    adminPath: "/admin/news",
    labels: {
      singular: "뉴스",
      listTitle: "뉴스",
      listDescription: "(주)성원기업사의 최신 소식을 확인하세요.",
      metaDescription: "(주)성원기업사의 최신 뉴스와 소식을 확인하세요.",
      empty: "등록된 뉴스가 없습니다.",
      notFoundTitle: "뉴스를 찾을 수 없습니다",
      backToList: "뉴스 목록",
      adminTitle: "뉴스 관리",
      createButton: "새 뉴스 작성",
    },
    findMany: () => prisma.news.findMany({ orderBy: { date: "desc" } }),
    findById: (id) => prisma.news.findUnique({ where: { id } }),
    create: (input) => prisma.news.create({ data: toContentData(input) }),
    update: (id, input) =>
      prisma.news.update({ where: { id }, data: toContentData(input) }),
    remove: async (id) => {
      await prisma.news.delete({ where: { id } });
    },
  },
  notices: {
    key: "notices",
    tag: "notices",
    publicPath: "/notices",
    adminPath: "/admin/notices",
    labels: {
      singular: "공지사항",
      listTitle: "공지사항",
      listDescription: "(주)성원기업사의 공지사항을 확인하세요.",
      metaDescription: "(주)성원기업사의 공지사항을 확인하세요.",
      empty: "등록된 공지사항이 없습니다.",
      notFoundTitle: "공지사항을 찾을 수 없습니다",
      backToList: "공지사항 목록",
      adminTitle: "공지사항 관리",
      createButton: "새 공지 작성",
    },
    findMany: () => prisma.notice.findMany({ orderBy: { date: "desc" } }),
    findById: (id) => prisma.notice.findUnique({ where: { id } }),
    create: (input) => prisma.notice.create({ data: toContentData(input) }),
    update: (id, input) =>
      prisma.notice.update({ where: { id }, data: toContentData(input) }),
    remove: async (id) => {
      await prisma.notice.delete({ where: { id } });
    },
  },
};

export function buildListMetadata(config: ContentConfig): Metadata {
  return {
    title: config.labels.listTitle,
    description: config.labels.metaDescription,
    alternates: {
      canonical: config.publicPath,
    },
    openGraph: {
      title: `${config.labels.listTitle} | (주)성원기업사`,
      description: config.labels.metaDescription,
      url: config.publicPath,
    },
  };
}

export async function buildDetailMetadata(
  config: ContentConfig,
  id: string,
): Promise<Metadata> {
  const parsed = Number(id);
  const record = Number.isInteger(parsed)
    ? await config.findById(parsed).catch(() => null)
    : null;

  if (!record) {
    return { title: config.labels.notFoundTitle };
  }

  const pageUrl = `${config.publicPath}/${id}`;
  const description = record.content?.slice(0, 160) || undefined;

  return {
    title: record.title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: record.title,
      description,
      url: pageUrl,
    },
  };
}
