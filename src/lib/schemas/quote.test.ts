import { describe, it, expect } from "vitest";
import {
  QUOTE_STATUSES,
  quoteStatusSchema,
  quoteCreateSchema,
} from "./quote";

describe("quoteStatusSchema", () => {
  it.each(QUOTE_STATUSES)("허용된 상태값 통과: %s", (status) => {
    expect(quoteStatusSchema.parse({ status })).toEqual({ status });
  });

  it("허용되지 않은 상태값 거부", () => {
    const result = quoteStatusSchema.safeParse({ status: "bogus" });
    expect(result.success).toBe(false);
  });

  it("status 누락 거부", () => {
    expect(quoteStatusSchema.safeParse({}).success).toBe(false);
  });
});

describe("quoteCreateSchema", () => {
  const valid = {
    companyName: "(주)성원기업사",
    contactPerson: "홍길동",
    phone: "010-1234-5678",
    email: "test@example.com",
  };

  it("필수 필드만으로 통과", () => {
    expect(quoteCreateSchema.parse(valid)).toMatchObject(valid);
  });

  it("잘못된 이메일 거부", () => {
    const result = quoteCreateSchema.safeParse({
      ...valid,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("회사명 빈 문자열 거부", () => {
    expect(
      quoteCreateSchema.safeParse({ ...valid, companyName: "" }).success,
    ).toBe(false);
  });

  it("comment 2000자 초과 거부", () => {
    expect(
      quoteCreateSchema.safeParse({ ...valid, comment: "a".repeat(2001) })
        .success,
    ).toBe(false);
  });
});
