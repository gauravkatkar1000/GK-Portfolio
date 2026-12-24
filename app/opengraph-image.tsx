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
          background: "#0f1115",
          color: "#ecebe6",
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 700 }}>Gaurav Katkar</div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#e8b45a" }}>AI Solutions Developer</div>
        <div style={{ fontSize: 30, marginTop: 40, color: "#a3a7b0" }}>
          Voice AI · RAG · Agents · MCP
        </div>
      </div>
    ),
    size,
  );
}
