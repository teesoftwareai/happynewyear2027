import { createElement as h } from "react";
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-dynamic";

const themes: Record<string, { start: string; end: string; ink: string; name: string }> = {
  celebrate: { start: "#34205f", end: "#f08b78", ink: "#ffe6a6", name: "A NEW CHAPTER BEGINS" },
  gold: { start: "#171b2d", end: "#b78b48", ink: "#f7d98d", name: "MAKE IT MEANINGFUL" },
  minimal: { start: "#e7e8f2", end: "#c8d8e8", ink: "#4b5873", name: "A FRESH BEGINNING" },
  cute: { start: "#ffd6df", end: "#d9e8ff", ink: "#8c4566", name: "SENDING YOU LOVE" },
  nature: { start: "#153f38", end: "#b1bd7c", ink: "#e8f2c8", name: "GROW INTO YOUR BEST" },
  midnight: { start: "#111a3b", end: "#7b6ca8", ink: "#e5e3ff", name: "THE FUTURE IS YOURS" },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const theme = themes[searchParams.get("theme") || "celebrate"] || themes.celebrate;
  const recipient = (searchParams.get("to") || "แด่คนพิเศษ").slice(0, 50);
  const sender = (searchParams.get("from") || "จากใจ").slice(0, 50);
  const message = (searchParams.get("message") || "ขอให้ปีใหม่นี้เต็มไปด้วยความสุขและรอยยิ้ม").slice(0, 240);
  let fonts: { name: string; data: ArrayBuffer; weight: 400; style: "normal" }[] = [];
  try {
    const css = await fetch("https://fonts.googleapis.com/css2?family=Prompt:wght@400&display=swap", {
      headers: { "User-Agent": "Mozilla/5.0" },
    }).then((response) => response.text());
    const thaiFace = css.split("@font-face").find((block) => block.includes("U+0E00-0E7F"));
    const fontUrl = thaiFace?.match(/url\((https:[^)]+)\)/)?.[1];
    if (fontUrl) {
      const data = await fetch(fontUrl).then((response) => response.arrayBuffer());
      fonts = [{ name: "Prompt", data, weight: 400, style: "normal" }];
    }
  } catch {
    // Keep the generated card available even if the external font cannot be fetched.
  }

  const card = h("div", {
    style: {
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", position: "relative",
      background: `linear-gradient(135deg, ${theme.start}, ${theme.end})`,
      color: theme.ink, fontFamily: "Prompt, sans-serif", textAlign: "center", padding: 90,
    },
  },
    h("div", { style: { position: "absolute", inset: 34, border: "2px solid rgba(255,255,255,.32)", borderRadius: 28, display: "flex" } }),
    h("div", { style: { fontSize: 64, display: "flex" } }, theme.name),
    h("div", { style: { marginTop: 36, fontSize: 34, letterSpacing: 14, display: "flex" } }, "HAPPY NEW YEAR"),
    h("div", { style: { marginTop: 0, fontSize: 190, fontWeight: 800, lineHeight: 1.15, display: "flex" } }, "2027"),
    h("div", { style: { width: 150, height: 2, background: theme.ink, opacity: .5, display: "flex", marginTop: 14 } }),
    h("div", { style: { fontSize: 32, fontWeight: 600, marginTop: 34, display: "flex" } }, `ถึง ${recipient}`),
    h("div", { style: { fontSize: 27, lineHeight: 1.55, marginTop: 20, maxWidth: 900, display: "flex", whiteSpace: "pre-wrap" } }, message),
    h("div", { style: { fontSize: 24, marginTop: 46, display: "flex" } }, `ด้วยความปรารถนาดี · ${sender}`)
  );

  return new ImageResponse(card, { width: 1200, height: 1200, fonts });
}
