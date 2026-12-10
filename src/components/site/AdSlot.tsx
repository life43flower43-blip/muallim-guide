"use client";

// مساحة إعلان Google AdSense — تظهر فقط إذا ضُبط NEXT_PUBLIC_ADSENSE_CLIENT،
// وفي صفحات المحتوى العامة وحدها، بعيدًا عن أزرار التطبيق (سياسة النقرات العرضية).
import { useEffect } from "react";

import { ADSENSE_CLIENT as CLIENT } from "@/lib/ads";

// رقم الوحدة الإعلانية «تربوي» (ليس سرًّا)؛ يمكن تغييره بالمتغير NEXT_PUBLIC_ADSENSE_SLOT
const SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT || "4725010651";

export default function AdSlot({ slot }: { slot?: string }) {
  useEffect(() => {
    if (!CLIENT || !SLOT) return;
    try {
      ((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle ||= []).push({});
    } catch {}
  }, []);
  if (!CLIENT || !SLOT) return null;
  return (
    <div className="my-8">
      <p className="mb-1 text-center text-xs text-muted-foreground">إعلان</p>
      <ins className="adsbygoogle block" style={{ display: "block" }} data-ad-client={CLIENT} data-ad-slot={slot ?? SLOT} data-ad-format="auto" data-full-width-responsive="true" />
    </div>
  );
}
