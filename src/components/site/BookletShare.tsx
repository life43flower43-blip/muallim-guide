"use client";
// مشاركة الملزمة: واتساب وتيليجرام ونسخ الرابط
import { useState } from "react";
import { Link2, MessageCircle, Send } from "lucide-react";

export default function BookletShare({ url, title }: { url: string; title: string }) {
  const [done, setDone] = useState(false);
  const text = `${title}\n${url}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 2000); } catch { window.prompt("انسخ الرابط", url); }
  };
  const btn = "inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#168477] bg-white px-1.5 text-[14px] font-bold text-[#168477] hover:bg-[#C5E5DF]";
  return (
    <div className="mt-4 rounded-2xl border border-[#E2ECE6] bg-white p-4">
      <p className="text-center text-[16px] font-extrabold text-[#14302A]">شارك الملزمة</p>
      <div className="mt-3 flex gap-1.5">
        <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className={btn}><MessageCircle className="h-4 w-4 shrink-0" />واتساب</a>
        <a href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" className={btn}><Send className="h-4 w-4 shrink-0" />تيليجرام</a>
        <button type="button" onClick={copy} className={btn}><Link2 className="h-4 w-4 shrink-0" />{done ? "تم" : "نسخ"}</button>
      </div>
    </div>
  );
}
