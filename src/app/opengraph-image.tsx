import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "VentureD — 公益创新赛事";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0f0e2a 0%, #1a1760 55%, #0d0c28 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow orbs */}
        <div style={{
          position: "absolute", top: -100, right: -100,
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.18), transparent)",
          display: "flex",
        }} />
        <div style={{
          position: "absolute", bottom: -80, left: 100,
          width: 350, height: 350, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249,115,22,0.10), transparent)",
          display: "flex",
        }} />

        {/* Top: logo + eyebrow */}
        <div style={{ display: "flex", alignItems: "center", padding: "52px 64px 0", gap: 20 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "8px 20px", borderRadius: 999,
            background: "rgba(99,102,241,0.15)",
            border: "1px solid rgba(99,102,241,0.35)",
          }}>
            <span style={{ color: "rgba(165,180,252,1)", fontSize: 13, fontWeight: 900, letterSpacing: "0.2em" }}>
              ✦  VENTURED
            </span>
          </div>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, fontWeight: 600, letterSpacing: "0.1em" }}>
            公益创新赛事
          </span>
        </div>

        {/* Center: main content */}
        <div style={{ display: "flex", flexDirection: "column", padding: "0 64px", gap: 16 }}>
          {/* Wordmark */}
          <div style={{ display: "flex", alignItems: "baseline", gap: 0 }}>
            <span style={{ fontSize: 112, fontWeight: 900, lineHeight: 1, color: "#1a1760", letterSpacing: "-0.02em", textShadow: "0 0 80px rgba(99,102,241,0.3)" }}>
              <span style={{ color: "white" }}>VENTURE</span>
              <span style={{
                background: "linear-gradient(135deg, #f97316, #ef4444)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}>D</span>
            </span>
          </div>

          {/* Tagline */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 40, height: 1.5, background: "rgba(99,102,241,0.5)" }} />
            <span style={{ fontSize: 24, fontWeight: 600, color: "rgba(255,255,255,0.55)", letterSpacing: "0.02em" }}>
              48 小时，让想法成为真实
            </span>
          </div>

          {/* Next event badge */}
          <div style={{ display: "flex", marginTop: 8 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 22px", borderRadius: 999,
              background: "rgba(249,115,22,0.12)",
              border: "1px solid rgba(249,115,22,0.35)",
            }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#f97316" }} />
              <span style={{ color: "#fb923c", fontSize: 15, fontWeight: 800, letterSpacing: "0.08em" }}>
                Shanghai 2027 · Jan 19–21
              </span>
            </div>
          </div>
        </div>

        {/* Bottom: stats bar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {/* Stats row */}
          <div style={{
            display: "flex",
            margin: "0 64px 40px",
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid rgba(99,102,241,0.15)",
            background: "rgba(255,255,255,0.03)",
          }}>
            {[
              { v: "500+", l: "Applicants" },
              { v: "8", l: "Countries" },
              { v: "63", l: "Universities" },
              { v: "350", l: "Participants" },
              { v: "109", l: "Projects" },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                flex: 1, padding: "18px 12px",
                borderRight: i < 4 ? "1px solid rgba(99,102,241,0.12)" : "none",
              }}>
                <span style={{ fontSize: 28, fontWeight: 900, color: "white", lineHeight: 1 }}>{s.v}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.3)", marginTop: 6, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.l}</span>
              </div>
            ))}
          </div>

          {/* Bottom gradient bar */}
          <div style={{ height: 4, background: "linear-gradient(90deg, #6366f1 0%, #8b5cf6 35%, #ec4899 65%, #f97316 100%)", display: "flex" }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
