// قالب صفحات الموقع العامة بالنمط المعتاد للمواقع، وسكربت الإعلانات هنا وحده لا في التطبيق
import { ADSENSE_CLIENT } from "@/lib/ads";
import type { Viewport } from "next";
import Script from "next/script";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { SITE_URL, YOUTUBE_URL, TELEGRAM_URL, FACEBOOK_URL } from "@/lib/public-bank";
import AppBar from "@/components/site/AppBar";
import CopyGuard from "@/components/site/CopyGuard";

const ADS = ADSENSE_CLIENT;

// صفحات الموقع تسمح بالتكبير للقراءة، بخلاف التطبيق
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5, userScalable: true, themeColor: "#136F5C" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh w-full max-w-[100vw] overflow-x-clip bg-[#F4F7F5] text-[#14302A]">
      {/* التطبيق المثبّت على الهاتف يفتح على التطبيق إذا فُتح على الصفحة الرئيسية للموقع فقط، وتبقى صفحات أدوات الرخصة تعمل من داخله */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{var m=function(q){return window.matchMedia&&matchMedia("(display-mode: "+q+")").matches};if((m("standalone")||m("fullscreen")||m("minimal-ui")||navigator.standalone||document.referrer.indexOf("android-app://")===0)&&location.pathname==="/"){location.replace("/app")}}catch(e){}`,
        }}
      />
      {/* بيانات منظمة يقرؤها Google: اسم الموقع، وخانة البحث في نتائج Google، والجهة الناشرة */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "تربوي",
              alternateName: "Turbawy",
              url: `${SITE_URL}/`,
              inLanguage: "ar",
              potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/search?q={search_term_string}`, "query-input": "required name=search_term_string" },
            },
            { "@context": "https://schema.org", "@type": "EducationalOrganization", name: "تربوي", url: `${SITE_URL}/`, logo: `${SITE_URL}/icons/icon-512-v4.png`, sameAs: [YOUTUBE_URL, TELEGRAM_URL, FACEBOOK_URL] },
          ]),
        }}
      />
      {/* داخل التطبيق (إطار مضمّن) تُخفى ترويسة الموقع وتذييله، فتظهر الصفحة جزءًا من التطبيق */}
      <script dangerouslySetInnerHTML={{ __html: `try{if(window.self!==window.top){document.documentElement.classList.add("in-app")}}catch(e){document.documentElement.classList.add("in-app")}` }} />
      {ADS && <Script async strategy="afterInteractive" crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS}`} />}
      <div data-chrome className="contents"><SiteHeader /></div>
      <main className="mx-auto max-w-6xl select-none px-4 pb-24 pt-6 md:pb-6 [&_input]:select-text [&_textarea]:select-text">{children}</main>
      <div data-chrome className="contents"><SiteFooter /><AppBar /></div>
      <CopyGuard />
    </div>
  );
}
