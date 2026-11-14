import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          background: "linear-gradient(135deg, #1a1760 0%, #4338ca 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <span
          style={{
            fontSize: 30,
            fontWeight: 900,
            color: "white",
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          V
        </span>
        <span
          style={{
            fontSize: 20,
            fontWeight: 900,
            lineHeight: 1,
            marginTop: 6,
            background: "linear-gradient(135deg, #f97316, #ef4444)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          D
        </span>
      </div>
    ),
    { ...size }
  );
}
