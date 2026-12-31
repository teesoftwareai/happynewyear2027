"use client";

import { useEffect, useMemo, useState } from "react";
import { generateWish, type Tone, type Topic } from "@/lib/wishes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCopy, faFeatherPointed, faGift, faHeart, faLeaf, faMoon, faPalette, faPaperPlane, faPenToSquare, faStar, faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";


type LiffProfile = { displayName: string; pictureUrl?: string };
type LiffMessage = { type: "flex"; altText: string; contents: Record<string, unknown> };
type LiffSdk = {
  init(config: { liffId: string }): Promise<void>;
  isLoggedIn(): boolean;
  isInClient(): boolean;
  login(config?: { redirectUri?: string }): void;
  getProfile(): Promise<LiffProfile>;
  isApiAvailable(apiName: string): boolean;
  shareTargetPicker(messages: LiffMessage[]): Promise<{ status: string } | null>;
};
const LIFF_ID = process.env.NEXT_PUBLIC_LIFF_ID?.trim() || "1656032875-ak7bogVj";
const LIFF_URL = "https://liff.line.me/1656032875-ak7bogVj";

function getLiff(): LiffSdk | undefined {
  return (window as Window & { liff?: LiffSdk }).liff;
}

const templates = [
  { id: "celebrate", name: "The Celebration", hint: "สีสันสดใส มีพลัง", icon: faGift, bg: "from-[#34205f] via-[#8c3b86] to-[#f08b78]", accent: "text-[#ffe6a6]", deco: "A NEW CHAPTER BEGINS" },
  { id: "gold", name: "Golden Hour", hint: "เรียบหรูและอบอุ่น", icon: faStar, bg: "from-[#171b2d] via-[#4c3c2a] to-[#b78b48]", accent: "text-[#f7d98d]", deco: "MAKE IT MEANINGFUL" },
  { id: "minimal", name: "Soft Minimal", hint: "น้อยแต่มาก สบายตา", icon: faFeatherPointed, bg: "from-[#e7e8f2] to-[#c8d8e8]", accent: "text-[#4b5873]", deco: "A FRESH BEGINNING" },
  { id: "cute", name: "Pastel Note", hint: "พาสเทล เป็นกันเอง", icon: faHeart, bg: "from-[#ffd6df] via-[#f8d9bd] to-[#d9e8ff]", accent: "text-[#8c4566]", deco: "SENDING YOU LOVE" },
  { id: "nature", name: "New Roots", hint: "ธรรมชาติและการเติบโต", icon: faLeaf, bg: "from-[#153f38] via-[#387b62] to-[#b1bd7c]", accent: "text-[#e8f2c8]", deco: "GROW INTO YOUR BEST" },
  { id: "midnight", name: "After Midnight", hint: "ค่ำคืนและความหวัง", icon: faMoon, bg: "from-[#111a3b] via-[#283e77] to-[#7b6ca8]", accent: "text-[#e5e3ff]", deco: "THE FUTURE IS YOURS" }
];

export default function NewYearStudio() {
  const [template, setTemplate] = useState("celebrate");
  const [recipient, setRecipient] = useState("");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("ขอให้ปีใหม่นี้เต็มไปด้วยรอยยิ้ม สุขภาพแข็งแรง และความสำเร็จในทุกสิ่งที่ตั้งใจ");
  const [tone, setTone] = useState<Tone>("warm");
  const [topic, setTopic] = useState<Topic>("general");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [lineProfile, setLineProfile] = useState<{ displayName: string; pictureUrl?: string } | null>(null);
  const [liffStatus, setLiffStatus] = useState("กำลังตรวจสอบการเชื่อมต่อ LINE...");
  const selected = useMemo(() => templates.find((item) => item.id === template) ?? templates[0], [template]);
  const flexTheme = useMemo(() => ({
    celebrate: { background: "#34205F", heading: "#FFE6A6", text: "#FFF7E8", muted: "#E9DDFB", separator: "#80639C", accent: "#F08B78", button: "#C653A5", avatar: "#8B5CF6" },
    gold: { background: "#171B2D", heading: "#F7D98D", text: "#FFF3D6", muted: "#D8C9A9", separator: "#5D503D", accent: "#B78B48", button: "#A77B3C", avatar: "#A77B3C" },
    minimal: { background: "#EEF1F8", heading: "#34415B", text: "#3F4D67", muted: "#68758C", separator: "#D3DBE8", accent: "#8196B5", button: "#647A9C", avatar: "#647A9C" },
    cute: { background: "#FFF0F4", heading: "#8C4566", text: "#854B68", muted: "#AD7890", separator: "#F3CAD8", accent: "#E78EAF", button: "#D96F9C", avatar: "#D96F9C" },
    nature: { background: "#153F38", heading: "#E8F2C8", text: "#F0F7E8", muted: "#C5DDCD", separator: "#477B68", accent: "#75A88A", button: "#397D61", avatar: "#397D61" },
    midnight: { background: "#111A3B", heading: "#E5E3FF", text: "#F0EFFF", muted: "#C3C9F0", separator: "#46558A", accent: "#8D8BCE", button: "#6467B5", avatar: "#6467B5" },
  }[selected.id] ?? { background: "#34205F", heading: "#FFE6A6", text: "#FFF7E8", muted: "#E9DDFB", separator: "#80639C", accent: "#F08B78", button: "#C653A5", avatar: "#8B5CF6" }), [selected.id]);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || (typeof window !== "undefined" ? window.location.origin : "");
  useEffect(() => {
    let active = true;
    const replyTo = new URLSearchParams(window.location.search).get("replyTo");
    if (replyTo) setRecipient(replyTo);
    async function checkLineProfile() {
      const liffId = LIFF_ID;
      if (!liffId) {
        setLiffStatus("ยังไม่ได้ตั้งค่า LIFF ID");
        return;
      }
      try {
        const liff = getLiff();
        if (!liff) {
          setLiffStatus("LIFF SDK ยังโหลดไม่สำเร็จ กรุณารีเฟรชหน้าเว็บ");
          return;
        }
        await liff.init({ liffId });
        if (!active) return;
        if (!liff.isLoggedIn()) {
          setLiffStatus("กำลังเข้าสู่ระบบ LINE...");
          if (!liff.isInClient()) {
            liff.login({ redirectUri: window.location.href });
            return;
          }
          setLiffStatus("กรุณาเข้าสู่ระบบ LINE");
          return;
        }
        const profile = await liff.getProfile();
        if (!active) return;
        setLineProfile({ displayName: profile.displayName, pictureUrl: profile.pictureUrl });
        setSender((current) => current.trim() ? current : profile.displayName);
        setLiffStatus("เชื่อมต่อ LINE สำเร็จ");
      } catch (error) {
        if (!active) return;
        const detail = error instanceof Error ? error.message : "ตรวจสอบ LIFF ไม่สำเร็จ";
        setLiffStatus(`เชื่อมต่อ LINE ไม่สำเร็จ: ${detail}`);
      }
    }
    void checkLineProfile();
    return () => { active = false; };
  }, []);

  const shareText = `สุขสันต์วันปีใหม่ 2027!\\nถึง ${recipient.trim() || "คนพิเศษ"}\\n\\n${message}\\n\\nด้วยความปรารถนาดีจาก ${sender.trim() || "ฉัน"}\\n\\nสร้างการ์ดของคุณได้ที่ ${LIFF_URL}`;

  function createWish() {
    setMessage(generateWish(tone, topic, recipient));
    setNotice("สร้างคำอวยพรใหม่ให้แล้ว");
  }

  async function shareCard() {
    setBusy(true);
    setNotice("");
    try {
      const liffId = LIFF_ID;
      if (liffId) {
        const liff = getLiff();
        if (!liff) {
          setNotice("LIFF SDK ยังโหลดไม่สำเร็จ กรุณารีเฟรชหน้าเว็บ");
          return;
        }
        if (!liff.isLoggedIn()) {
          if (!liff.isInClient()) {
            liff.login({ redirectUri: window.location.href });
            return;
          }
          setNotice("กรุณาเข้าสู่ระบบ LINE ก่อนส่งการ์ด");
          return;
        }
        if (liff.isApiAvailable("shareTargetPicker")) {
          if (!lineProfile) {
            setNotice("ยังตรวจสอบโปรไฟล์ LINE ไม่สำเร็จ กรุณารอสักครู่แล้วลองใหม่");
            return;
          }
          const profile = lineProfile;
          const displayName = profile.displayName || sender.trim() || "ผู้ส่งคำอวยพร";
          const replyUrl = new URL(LIFF_URL);
          replyUrl.searchParams.set("replyTo", displayName);
          const imageUrl = "https://iili.io/YSeuT2Ar.jpg";
          const profileRow = profile.pictureUrl
            ? { type: "image", url: profile.pictureUrl, size: "sm", aspectMode: "cover", aspectRatio: "1:1", flex: 0 }
            : { type: "box", layout: "vertical", width: "36px", height: "36px", cornerRadius: "18px", backgroundColor: flexTheme.avatar, justifyContent: "center", alignItems: "center", contents: [{ type: "text", text: displayName.slice(0, 1), color: "#FFFFFF", weight: "bold", size: "md", align: "center" }], flex: 0 };
          const flexMessage = {
            type: "bubble",
            size: "giga",
            hero: {
              type: "image",
              url: imageUrl.toString(),
              size: "full",
              aspectRatio: "1:1",
              aspectMode: "cover",
              action: { type: "uri", label: "เปิดการ์ด", uri: imageUrl.toString() },
            },
            body: {
              type: "box",
              layout: "vertical",
              spacing: "md",
              backgroundColor: flexTheme.background,
              paddingAll: "20px",
              contents: [
                { type: "text", text: "HAPPY NEW YEAR 2027", size: "xs", weight: "bold", color: flexTheme.accent },
                { type: "text", text: recipient.trim() ? `ถึงคุณ${recipient.trim()}` : "ส่งความสุขถึงคุณ", size: "lg", weight: "bold", color: flexTheme.heading, wrap: true },
                { type: "text", text: message, size: "sm", color: flexTheme.text, wrap: true },
                { type: "separator", margin: "md", color: flexTheme.separator },
                {
                  type: "box",
                  layout: "horizontal",
                  spacing: "md",
                  alignItems: "center",
                  contents: [
                    profileRow,
                    { type: "box", layout: "vertical", flex: 1, spacing: "xs", contents: [
                      { type: "text", text: "ส่งคำอวยพรโดย", size: "xs", color: flexTheme.muted },
                      { type: "text", text: displayName, size: "sm", weight: "bold", color: flexTheme.heading, wrap: true },
                    ] },
                  ],
                },
              ],
            },
            footer: {
              type: "box",
              layout: "vertical",
              backgroundColor: flexTheme.background,
              paddingAll: "12px",
              contents: [{
                type: "button",
                style: "primary",
                color: flexTheme.button,
                action: { type: "uri", label: "เขียนคำอวยพรตอบกลับ", uri: replyUrl.toString() },
              }],
            },
          };
          const result = await liff.shareTargetPicker([
            { type: "flex", altText: `การ์ดอวยพรปีใหม่ 2027 จาก ${displayName}`, contents: flexMessage } as Parameters<typeof liff.shareTargetPicker>[0][number],
          ]);
          setNotice(result === null ? "คุณยกเลิกการเลือกผู้รับแล้ว" : "ส่งการ์ด Flex Message แล้ว ผู้รับสามารถกดเขียนคำอวยพรตอบกลับได้");
          return;
        }
        setNotice("Share Target Picker ยังไม่พร้อมใช้งาน กรุณาเปิดใช้งานใน LINE Developers Console และยอมรับข้อตกลงการใช้งาน");
        return;
      }
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: "Happy New Year 2027", text: shareText, url: LIFF_URL });
        setNotice("เปิดเมนูแชร์ของอุปกรณ์แล้ว");
      } else if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setNotice("คัดลอกคำอวยพรแล้ว นำไปวางใน LINE ได้เลย");
      } else {
        setNotice("กรุณาคัดลอกข้อความจากตัวอย่างการ์ดเพื่อส่งต่อ");
      }
    } catch (error) {
      const detail = error instanceof Error ? error.message : "ไม่สามารถเปิดหน้าส่งการ์ดได้";
      setNotice(`ยังส่งการ์ดไม่สำเร็จ: ${detail}`);
    } finally {
      setBusy(false);
    }
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(shareText);
      setNotice("คัดลอกข้อความพร้อมลิงก์แล้ว");
    } catch {
      setNotice("เบราว์เซอร์ไม่อนุญาตให้คัดลอก กรุณาเลือกข้อความแล้วคัดลอก");
    }
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed -left-40 -top-40 h-96 w-96 rounded-full bg-fuchsia-200/40 blur-3xl" />
      <div className="pointer-events-none fixed -right-40 top-40 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />
      <header className="relative mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <a href="#" className="flex items-center gap-3 font-bold tracking-tight"><span className="brand-mark"><FontAwesomeIcon icon={faGift} /></span><span>HAPPY<span className="text-fuchsia-600">2027</span><small className="block text-[10px] font-medium tracking-[.22em] text-slate-400">NEW YEAR CARD STUDIO</small></span></a>
        <span className="header-note"><span className="status-dot" /> YOUR YEAR, YOUR STORY</span>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-3 py-2 shadow-sm">
          {lineProfile?.pictureUrl ? <img src={lineProfile.pictureUrl} alt="รูปโปรไฟล์ LINE" className="h-8 w-8 rounded-full object-cover" /> : <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">L</span>}
          <span className="min-w-0 text-left"><span className="block text-[9px] font-semibold tracking-wide text-slate-400">LINE PROFILE</span><span className="block max-w-36 truncate text-xs font-bold text-slate-700">{lineProfile?.displayName || liffStatus}</span></span>
        </div>
      </header>

      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800"><span>2027</span> <span className="eyebrow-line" /> A NOTE FOR SOMEONE SPECIAL</div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#211a38] sm:text-6xl">ส่งความสุขให้คนพิเศษ<br /><span className="newyear-light">ในปีใหม่ 2027</span></h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">ออกแบบการ์ดในแบบของคุณ เติมคำอวยพรจากใจ แล้วส่งต่อรอยยิ้มได้ง่าย ๆ ผ่าน LINE</p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_.95fr]">
          <section className="glass rounded-[2rem] border border-white p-5 shadow-xl shadow-violet-900/5 sm:p-7">
            <div className="mb-6 flex items-center justify-between"><div><p className="text-xs font-semibold tracking-[.18em] text-fuchsia-600">01 / DESIGN</p><h2 className="mt-1 text-xl font-bold text-slate-800">ออกแบบการ์ดของคุณ</h2></div><FontAwesomeIcon icon={faPalette} className="text-fuchsia-500" /></div>
            <p className="mb-3 text-sm font-semibold text-slate-700">เลือกเทมเพลต</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {templates.map((item) => <button key={item.id} onClick={() => setTemplate(item.id)} className={`group rounded-2xl border-2 p-2 text-left transition ${template === item.id ? "border-fuchsia-500 bg-fuchsia-50/70 shadow-md shadow-fuchsia-100" : "border-slate-100 bg-white/70 hover:border-slate-300"}`}>
                <span className={`flex h-20 items-center justify-center rounded-xl bg-gradient-to-br ${item.bg} text-3xl text-white drop-shadow-md`}><FontAwesomeIcon icon={item.icon} /></span><span className="mt-2 block text-xs font-bold text-slate-800">{item.name}</span><span className="block text-[10px] text-slate-400">{item.hint}</span>
              </button>)}
            </div>

            <div className="my-7 h-px bg-slate-200/70" />
            <div className="mb-4 flex items-center justify-between"><div><p className="text-xs font-semibold tracking-[.18em] text-fuchsia-600">02 / PERSONALIZE</p><h2 className="mt-1 text-xl font-bold text-slate-800">เติมข้อความจากใจ</h2></div><FontAwesomeIcon icon={faPenToSquare} className="text-violet-500" /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-slate-600">ส่งถึง (ไม่บังคับ)<input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="ชื่อผู้รับ" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-fuchsia-400 focus:ring-4 focus:ring-fuchsia-100" /></label>
              <label className="text-xs font-semibold text-slate-600">จาก (ไม่บังคับ)<input value={sender} onChange={(e) => setSender(e.target.value)} placeholder="ชื่อของคุณ" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-fuchsia-400 focus:ring-4 focus:ring-fuchsia-100" /></label>
            </div>
            <div className="mt-5 rounded-2xl bg-violet-50/80 p-4">
              <div className="mb-3 flex items-center gap-2"><FontAwesomeIcon icon={faWandMagicSparkles} className="text-violet-600" /><p className="text-sm font-bold text-violet-900">ผู้ช่วยสร้างคำอวยพร</p><span className="ml-auto rounded-full bg-white px-2 py-1 text-[9px] font-semibold text-violet-500">ไม่ใช้ API</span></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-medium text-violet-900">โทนข้อความ<select value={tone} onChange={(e) => setTone(e.target.value as Tone)} className="mt-1.5 w-full rounded-xl border-0 bg-white px-3 py-2.5 text-sm"><option value="warm">อบอุ่น เป็นกันเอง</option><option value="formal">สุภาพ เป็นทางการ</option><option value="fun">สนุก สดใส</option><option value="short">สั้น กระชับ</option></select></label>
                <label className="text-xs font-medium text-violet-900">เนื้อหาคำอวยพร<select value={topic} onChange={(e) => setTopic(e.target.value as Topic)} className="mt-1.5 w-full rounded-xl border-0 bg-white px-3 py-2.5 text-sm"><option value="general">ความสุขทั่วไป</option><option value="health">สุขภาพแข็งแรง</option><option value="success">ความสำเร็จ</option><option value="love">ความรักและมิตรภาพ</option><option value="work">การงานและธุรกิจ</option></select></label>
              </div>
              <button onClick={createWish} className="mt-3 w-full rounded-xl bg-violet-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-800"><FontAwesomeIcon icon={faWandMagicSparkles} className="mr-2 text-amber-200" /> สร้างคำอวยพรให้ฉัน <FontAwesomeIcon icon={faArrowRight} /></button>
            </div>
            <label className="mt-5 block text-xs font-semibold text-slate-600">ข้อความบนการ์ด<textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 outline-none focus:border-fuchsia-400 focus:ring-4 focus:ring-fuchsia-100" /></label>
          </section>

          <section className="lg:sticky lg:top-6">
            <div className="mb-4 flex items-center justify-between"><div><p className="text-xs font-semibold tracking-[.18em] text-fuchsia-600">03 / PREVIEW</p><h2 className="mt-1 text-xl font-bold text-slate-800">การ์ดพร้อมส่ง</h2></div><span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-slate-400 shadow-sm">LIVE PREVIEW</span></div>
            <div className={`card-glow relative isolate flex min-h-[430px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br px-7 py-12 text-center sm:min-h-[500px] sm:px-12 ${selected.bg}`}>
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full border border-white/20" /><div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full border border-white/20" /><div className="absolute inset-5 rounded-[1.5rem] border border-white/20" />
              <div className={`relative text-xl tracking-[.35em] ${selected.accent}`}>{selected.deco}</div>
              <div className={`relative my-7 text-3xl drop-shadow-lg sm:text-4xl ${selected.accent}`}><FontAwesomeIcon icon={selected.icon} /></div>
              <p className={`relative text-xs font-semibold tracking-[.38em] ${selected.accent}`}>HAPPY NEW YEAR</p>
              <h3 className={`relative my-3 text-7xl font-extrabold tracking-tight drop-shadow-md sm:text-8xl ${selected.accent}`}>2027</h3>
              <div className="relative mb-6 h-px w-24 bg-current opacity-40" />
              <p className={`relative mb-3 text-sm font-semibold ${selected.accent}`}>{recipient.trim() ? `ถึงคุณ${recipient}` : "แด่คนพิเศษ"}</p>
              <p className={`relative max-w-sm whitespace-pre-wrap text-sm leading-8 ${selected.accent}`}>{message}</p>
              <p className={`relative mt-8 text-xs font-medium ${selected.accent}`}>ด้วยความปรารถนาดี · {sender.trim() || "จากใจ"}</p>
              <div className={`relative mt-7 text-sm tracking-[.4em] ${selected.accent}`}>WISH YOU THE BEST</div>
            </div>
            <div className="mt-5 rounded-2xl border border-white bg-white/80 p-4 shadow-lg shadow-slate-200/40">
              <button disabled={busy || !lineProfile} onClick={shareCard} className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#06c755] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-green-200 transition hover:bg-[#05b64d] disabled:cursor-wait disabled:opacity-60"><FontAwesomeIcon icon={faPaperPlane} className="text-white" />{busy ? "กำลังเตรียมการแชร์..." : lineProfile ? "ส่งการ์ดผ่าน LINE" : "รอตรวจสอบโปรไฟล์ LINE..."}</button>
              <button onClick={copyText} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"><FontAwesomeIcon icon={faCopy} /> คัดลอกคำอวยพรและลิงก์</button>
              {notice && <p role="status" className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-center text-xs leading-6 text-slate-600">{notice}</p>}
              <p className="mt-3 text-center text-[10px] leading-5 text-slate-400">สถานะ LIFF: {liffStatus}{lineProfile ? ` · ชื่อ LINE: ${lineProfile.displayName}` : ""}</p>
            </div>
          </section>
        </div>
      </section>
      <footer className="relative border-t border-slate-200/70 bg-white/60 px-5 py-6 text-center text-xs text-slate-400">MADE FOR NEW BEGINNINGS · พัฒนาโดย <span className="font-semibold text-slate-600">ครบเครื่องเรื่องไอที</span></footer>
    </main>
  );
}
