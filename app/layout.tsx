import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy New Year 2027 | สร้างการ์ดอวยพร",
  description: "สร้างการ์ดอวยพรปีใหม่ 2027 เลือกเทมเพลต แต่งข้อความ และส่งให้คนพิเศษผ่าน LINE",
  applicationName: "Happy New Year 2027",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    title: "Happy New Year 2027",
    description: "ส่งความสุขและคำอวยพรดี ๆ ต้อนรับปี 2027",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>
        <Script src="https://static.line-scdn.net/liff/edge/2/sdk.js" strategy="beforeInteractive" charSet="utf-8" />
        {children}
      </body>
    </html>
  );
}
