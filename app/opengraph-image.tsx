import { ImageResponse } from "next/og";

export const alt = "Gaurav Katkar — AI Solutions Developer";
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
          justifyContent: "center",
          padding: "0 96px",
          background: "#faf9f6",
          color: "#161514",
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 700 }}>Gaurav Katkar</div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#1d4ed8" }}>AI Solutions Developer</div>
        <div style={{ fontSize: 30, marginTop: 40, color: "#6b6b6b" }}>
          Voice AI · RAG · Agents · MCP
        </div>
      </div>
    ),
    size,
  );
}
