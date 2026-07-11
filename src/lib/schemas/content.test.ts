import { describe, it, expect } from "vitest";
import { contentSchema, toContentData } from "./content";

describe("contentSchema", () => {
  it("제목+날짜만으로 통과", () => {
    const result = contentSchema.parse({ title: "제목", date: "2026-07-11" });
    expect(result.title).toBe("제목");
  });

  it("제목 빈 문자열 거부", () => {
    expect(
      contentSchema.safeParse({ title: "", date: "2026-07-11" }).success,
    ).toBe(false);
  });
});

describe("toContentData", () => {
  it("빈 content는 null로 변환", () => {
    const data = toContentData({ title: "제목", date: "2026-07-11" });
    expect(data.content).toBeNull();
  });

  it("date 문자열을 Date 객체로 변환", () => {
    const data = toContentData({ title: "제목", date: "2026-07-11" });
    expect(data.date).toBeInstanceOf(Date);
    expect(data.date.getFullYear()).toBe(2026);
  });

  it("content 값 보존", () => {
    const data = toContentData({
      title: "제목",
      content: "본문",
      date: "2026-07-11",
    });
    expect(data.content).toBe("본문");
  });
});
