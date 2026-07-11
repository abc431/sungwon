import { ImageResponse } from "next/og";

export const alt = "(주)성원기업사 - 산업용 단열재 전문기업";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0f172a",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 120,
            height: 8,
            backgroundColor: "#6366f1",
            borderRadius: 4,
            marginBottom: 48,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          (주)성원기업사
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 32,
            color: "#94a3b8",
          }}
        >
          보일러 단열재 전문 가공 · Since 1994
        </div>
      </div>
    ),
    size,
  );
}
