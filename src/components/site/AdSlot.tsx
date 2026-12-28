"use client";

// مساحة إعلان Google AdSense — تظهر فقط إذا ضُبط NEXT_PUBLIC_ADSENSE_CLIENT،
// وفي صفحات المحتوى العامة وحدها، بعيدًا عن أزرار التطبيق (سياسة النقرات العرضية).
import { useEffect, useRef, useState } from "react";

import { ADSENSE_CLIENT as CLIENT } from "@/lib/ads";

// رقم الوحدة الإعلانية «تربوي» (ليس سرًّا)؛ يمكن تغييره بالمتغير NEXT_PUBLIC_ADSENSE_SLOT
const SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT || "4725010651";

// إعلان الخلاصة (بين بطاقات القوائم)
const FEED_SLOT = "6039585616";
const FEED_KEY = "-gw-3+1f-3d+2z";
// إعلان داخل المقال
const ARTICLE_SLOT = "1282082955";
// إعلان المحتوى المقترح (متعدد)
const MULTI_SLOT = "4473729215";

export default function AdSlot({ slot, feed, inArticle, multi }: { slot?: string; feed?: boolean; inArticle?: boolean; multi?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    if (!CLIENT || !SLOT) return;
    try {
      ((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle ||= []).push({});
    } catch {}
    // لا تظهر المساحة ولا كلمة «إعلان» إلا إذا امتلأت فعلًا بإعلان
    const el = box.current?.querySelector("ins");
    if (!el) return;
    const check = () => setFilled(el.getAttribute("data-ad-status") === "filled");
    const mo = new MutationObserver(check);
    mo.observe(el, { attributes: true, attributeFilter: ["data-ad-status"] });
    check();
    return () => mo.disconnect();
  }, []);
  if (!CLIENT || !SLOT) return null;
  return (
    <div ref={box} className={filled ? "my-8" : "!my-0 h-0 overflow-hidden"} aria-hidden={filled ? undefined : true}>
      <p className="mb-1 text-center text-xs text-muted-foreground">إعلان</p>
      {multi ? (
        <ins className="adsbygoogle block" style={{ display: "block" }} data-ad-format="autorelaxed" data-ad-client={CLIENT} data-ad-slot={MULTI_SLOT} />
      ) : inArticle ? (
        <ins className="adsbygoogle block" style={{ display: "block", textAlign: "center" }} data-ad-layout="in-article" data-ad-format="fluid" data-ad-client={CLIENT} data-ad-slot={ARTICLE_SLOT} />
      ) : feed ? (
        <ins className="adsbygoogle block" style={{ display: "block" }} data-ad-format="fluid" data-ad-layout-key={FEED_KEY} data-ad-client={CLIENT} data-ad-slot={FEED_SLOT} />
      ) : (
        <ins className="adsbygoogle block" style={{ display: "block" }} data-ad-client={CLIENT} data-ad-slot={slot ?? SLOT} data-ad-format="auto" data-full-width-responsive="true" />
      )}
    </div>
  );
}
