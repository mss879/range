import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          background: "#6b1f2b",
          color: "#f4f1ea",
        }}
      >
        <div style={{ fontSize: 92, fontWeight: 600, lineHeight: 1 }}>R</div>
        <div style={{ fontSize: 16, letterSpacing: 6, marginTop: 10 }}>RANGE</div>
      </div>
    ),
    { ...size }
  );
}
