import { describe, it, expect } from "vitest";
import { insulationTypeSchema, toInsulationTypeData } from "./insulation";

describe("insulationTypeSchema", () => {
  it("이름만으로 통과, isSeoEnabled 기본값 true", () => {
    const result = insulationTypeSchema.parse({ name: "CR" });
    expect(result.isSeoEnabled).toBe(true);
  });

  it("이름 빈 문자열 거부", () => {
    expect(insulationTypeSchema.safeParse({ name: "" }).success).toBe(false);
  });
});

describe("toInsulationTypeData", () => {
  it("빈 옵션 필드는 null로 변환", () => {
    const data = toInsulationTypeData(
      insulationTypeSchema.parse({ name: "CR", slug: "" }),
    );
    expect(data.slug).toBeNull();
    expect(data.description).toBeNull();
    expect(data.metaTitle).toBeNull();
  });

  it("값이 있으면 보존", () => {
    const data = toInsulationTypeData(
      insulationTypeSchema.parse({ name: "CR", slug: "cr" }),
    );
    expect(data.slug).toBe("cr");
    expect(data.name).toBe("CR");
  });
});
