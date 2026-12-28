"use client";
// تبويبات الهاتف: شريط رفيع تحت الشعار يصل إلى الأقسام الكبيرة بضغطة، والقسم المفتوح تحته خط
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "@/components/NoPrefetchLink";

export default function MobileTabs({ tabs }: { tabs: { href: string; label: string; also?: string[] }[] }) {
  const path = usePathname() || "/";
  const on = useRef<HTMLAnchorElement>(null);
  const within = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(`${h}/`));
  // الأدق يغلب: «علم النفس» داخل «المقالات»
  const active = tabs
    .flatMap((t) => [t.href, ...(t.also ?? [])].filter(within).map((h) => ({ t, n: h.length })))
    .sort((a, b) => b.n - a.n)[0]?.t.href;
  // القسم المفتوح يظهر في الشريط ولو كان في آخره
  useEffect(() => {
    const el = on.current;
    const bar = el?.closest("nav");
    if (!el || !bar) return;
    const a = el.getBoundingClientRect();
    const b = bar.getBoundingClientRect();
    if (a.left < b.left || a.right > b.right) bar.scrollLeft += a.left - b.left - (b.width - a.width) / 2;
  }, [active]);
  return (
    <div className="relative border-b border-[#E2ECE6] bg-white md:hidden">
      <nav aria-label="أقسام الموقع" className="flex overflow-x-auto px-2 [scrollbar-width:none]">
        {tabs.map((t) => (
          <Link
            key={t.href}
            ref={t.href === active ? on : undefined}
            href={t.href}
            aria-current={t.href === active ? "page" : undefined}
            className={`flex h-11 shrink-0 items-center border-b-[3px] px-3 text-[15px] font-bold ${t.href === active ? "border-[#136F5C] text-[#136F5C]" : "border-transparent text-[#3A5249]"}`}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-l from-transparent to-white" />
    </div>
  );
}
