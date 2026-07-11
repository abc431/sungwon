import { describe, it, expect, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({ default: {} }));

const { contentConfig, buildListMetadata, buildDetailMetadata } = await import(
  "./config"
);

const record = {
  id: 1,
  type: null,
  title: "테스트 제목",
  content: "본문 ".repeat(100),
  color: null,
  date: new Date("2026-07-11"),
  createdAt: new Date("2026-07-11"),
  updatedAt: new Date("2026-07-11"),
};

describe("contentConfig wiring", () => {
  it("news와 notices가 서로 다른 경로/태그를 가짐", () => {
    expect(contentConfig.news.publicPath).toBe("/news");
    expect(contentConfig.notices.publicPath).toBe("/notices");
    expect(contentConfig.news.tag).not.toBe(contentConfig.notices.tag);
    expect(contentConfig.news.adminPath).toBe("/admin/news");
    expect(contentConfig.notices.adminPath).toBe("/admin/notices");
  });
});

describe("buildListMetadata", () => {
  it("canonical과 openGraph url이 publicPath와 일치", () => {
    const meta = buildListMetadata(contentConfig.news);
    expect(meta.alternates?.canonical).toBe("/news");
    expect(meta.openGraph?.url).toBe("/news");
    expect(meta.title).toBe("뉴스");
  });
});

describe("buildDetailMetadata", () => {
  it("레코드 없으면 notFound 제목", () => {
    const meta = buildDetailMetadata(contentConfig.news, null, "999");
    expect(meta.title).toBe("뉴스를 찾을 수 없습니다");
  });

  it("description은 160자로 잘림", () => {
    const meta = buildDetailMetadata(contentConfig.news, record, "1");
    expect(meta.title).toBe("테스트 제목");
    expect((meta.description as string).length).toBeLessThanOrEqual(160);
    expect(meta.alternates?.canonical).toBe("/news/1");
  });
});
