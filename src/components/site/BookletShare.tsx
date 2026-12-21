"use client";
// لوحة مشاركة الملزمة: مربع الرابط وزر النسخ، وثمانية أزرار مشاركة، والرمز السريع
import { useState } from "react";
import { Facebook, Link2, Linkedin, Mail, MessageCircle, QrCode, Send, Share2, Twitter } from "lucide-react";

export default function BookletShare({ url, title, cover, qr }: { url: string; title: string; cover: string; qr: string }) {
  const [done, setDone] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 2000); } catch { window.prompt("انسخ الرابط", url); }
  };
  const items: { label: string; href?: string; icon: React.ReactNode; onClick?: () => void }[] = [
    { label: "تيليجرام", href: `https://t.me/share/url?url=${u}&text=${t}`, icon: <Send className="h-6 w-6 text-[#2A9BD6]" /> },
    { label: "إكس", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, icon: <Twitter className="h-6 w-6 text-[#14302A]" /> },
    { label: "فيسبوك", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <Facebook className="h-6 w-6 text-[#1877F2]" /> },
    { label: "واتساب", href: `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`, icon: <MessageCircle className="h-6 w-6 text-[#25A244]" /> },
    { label: "الرمز السريع", onClick: () => setShowQr((v) => !v), icon: <QrCode className="h-6 w-6 text-[#14302A]" /> },
    { label: "بنترست", href: `https://pinterest.com/pin/create/button/?url=${u}&media=${encodeURIComponent(cover)}&description=${t}`, icon: <Share2 className="h-6 w-6 text-[#E60023]" /> },
    { label: "البريد", href: `mailto:?subject=${t}&body=${encodeURIComponent(`${title}\n${url}`)}`, icon: <Mail className="h-6 w-6 text-[#B5651D]" /> },
    { label: "لينكدإن", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: <Linkedin className="h-6 w-6 text-[#0A66C2]" /> },
  ];
  const tile = "flex flex-col items-center gap-1.5 rounded-xl border border-[#E2ECE6] bg-[#F4F7F5] px-1 py-3 text-[13px] font-bold text-[#14302A] hover:border-[#168477]";
  return (
    <div className="mt-4 rounded-2xl border border-[#E2ECE6] bg-white p-4">
      <p className="text-center text-[16px] font-extrabold text-[#14302A]">شارك الملزمة</p>
      <div className="mt-3 rounded-xl border border-[#E2ECE6] bg-[#F4F7F5] p-2">
        <p dir="ltr" className="break-all px-2 py-2 text-center text-[14px] font-bold text-[#14302A]">{url}</p>
        <button type="button" onClick={copy} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#168477] text-[15px] font-extrabold text-white hover:bg-[#136F5C]">
          <Link2 className="h-4 w-4" />{done ? "تم النسخ" : "نسخ الرابط"}
        </button>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {items.map((it) => it.href
          ? <a key={it.label} href={it.href} target="_blank" rel="noopener noreferrer" className={tile}>{it.icon}{it.label}</a>
          : <button key={it.label} type="button" onClick={it.onClick} className={tile}>{it.icon}{it.label}</button>)}
      </div>
      {showQr && (
        <div className="mt-3 flex flex-col items-center rounded-xl border border-[#E2ECE6] p-3">
          <div className="h-44 w-44" role="img" aria-label="الرمز السريع لفتح الملزمة" dangerouslySetInnerHTML={{ __html: qr }} />
          <p className="mt-2 text-[13px] font-bold text-[#4A6158]">امسح الرمز بكاميرا الجوال لتفتح الملزمة</p>
        </div>
      )}
    </div>
  );
}
