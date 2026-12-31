import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-dynamic";

const themes: Record<string, { start: string; end: string; ink: string; name: string }> = {
  celebrate: { start: "#34205f", end: "#f08b78", ink: "#ffe6a6", name: "🎊" },
  gold: { start: "#171b2d", end: "#b78b48", ink: "#f7d98d", name: "✨" },
  minimal: { start: "#e7e8f2", end: "#c8d8e8", ink: "#4b5873", name: "☁️" },
  cute: { start: "#ffd6df", end: "#d9e8ff", ink: "#8c4566", name: "🧸" },
  nature: { start: "#153f38", end: "#b1bd7c", ink: "#e8f2c8", name: "🌿" },
  midnight: { start: "#111a3b", end: "#7b6ca8", ink: "#e5e3ff", name: "🌙" },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const theme = themes[searchParams.get("theme") || "celebrate"] || themes.celebrate;
  const recipient = (searchParams.get("to") || "แด่คนพิเศษ").slice(0, 50);
  const sender = (searchParams.get("from") || "จากใจ").slice(0, 50);
  const message = (searchParams.get("message") || "ขอให้ปีใหม่นี้เต็มไปด้วยความสุขและรอยยิ้ม").slice(0, 240);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", background: `linear-gradient(135deg, ${theme.start}, ${theme.end})`, color: theme.ink, fontFamily: "sans-serif", textAlign: "center", padding: 90 }}>
        <div style={{ position: "absolute", inset: 34, border: "2px solid rgba(255,255,255,.32)", borderRadius: 28, display: "flex" }} />
        <div style={{ fontSize: 64, display: "flex" }}>{theme.name} ✦ ✧ ✦</div>
        <div style={{ marginTop: 36, fontSize: 34, letterSpacing: 14, display: "flex" }}>HAPPY NEW YEAR</div>
        <div style={{ marginTop: 0, fontSize: 190, fontWeight: 800, lineHeight: 1.15, display: "flex" }}>2027</div>
        <div style={{ width: 150, height: 2, background: theme.ink, opacity: .5, display: "flex", marginTop: 14 }} />
        <div style={{ fontSize: 32, fontWeight: 600, marginTop: 34, display: "flex" }}>ถึง {recipient}</div>
        <div style={{ fontSize: 27, lineHeight: 1.55, marginTop: 20, maxWidth: 900, display: "flex", whiteSpace: "pre-wrap" }}>{message}</div>
        <div style={{ fontSize: 24, marginTop: 46, display: "flex" }}>ด้วยความปรารถนาดี · {sender}</div>
      </div>
    ),
    { width: 1200, height: 1200 }
  );
}
