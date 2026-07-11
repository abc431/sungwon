import { describe, it, expect } from "vitest";
import { z } from "zod";
import { apiOk, apiError, handleApiError, parseIdParam } from "./responses";

describe("apiOk", () => {
  it("data와 message 포함", async () => {
    const res = apiOk({ id: 1 }, "완료");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      success: true,
      data: { id: 1 },
      message: "완료",
    });
  });

  it("인자 없이 { success: true }만 반환", async () => {
    expect(await apiOk().json()).toEqual({ success: true });
  });
});

describe("apiError", () => {
  it("상태 코드와 에러 메시지 반환", async () => {
    const res = apiError("인증이 필요합니다.", 401);
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({
      success: false,
      error: "인증이 필요합니다.",
    });
  });
});

describe("handleApiError", () => {
  it("ZodError는 400 + 첫 번째 메시지", async () => {
    const schema = z.object({ title: z.string().min(1, "제목을 입력해주세요") });
    const parsed = schema.safeParse({ title: "" });
    if (parsed.success) throw new Error("unreachable");

    const res = handleApiError(parsed.error, "폴백");
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      success: false,
      error: "제목을 입력해주세요",
    });
  });

  it("일반 에러는 500 + 폴백 메시지", async () => {
    const res = handleApiError(new Error("db down"), "저장에 실패했습니다.");
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({
      success: false,
      error: "저장에 실패했습니다.",
    });
  });
});

describe("parseIdParam", () => {
  it("양의 정수 문자열 통과", () => {
    expect(parseIdParam("42")).toBe(42);
  });

  it.each(["abc", "-1", "0", "1.5", ""])("잘못된 입력 거부: %s", (input) => {
    expect(parseIdParam(input)).toBeNull();
  });
});
