import { ImageResponse } from "next/og";

export const alt = "SOLVORA — Digital Business Solutions";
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
          justifyContent: "space-between",
          backgroundColor: "#101412",
          color: "#F5F5F0",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              width: 26,
              height: 26,
              borderRadius: 13,
              backgroundColor: "#A3E635",
            }}
          />
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 4 }}>SOLVORA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Bisnis Lebih Teratur.
          </div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#A3E635" }}>
            Bertumbuh Lebih Mudah.
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#8B9290" }}>
          Simplifying Business Through Technology.
        </div>
      </div>
    ),
    size,
  );
}
