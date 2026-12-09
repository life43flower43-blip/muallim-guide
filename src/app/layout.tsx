import { ADSENSE_CLIENT } from "@/lib/ads";
import type { Metadata, Viewport } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Script from "next/script";
import Providers from "./providers";
import ClientMonitor from "@/components/ClientMonitor";

// معرّف Google Analytics: يمكن تغييره من متغيرات Vercel دون تعديل الكود
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-N07YNJGJB2";

// خط تجوّل مستضاف مع التطبيق نفسه: لا ينتظر الفتح خوادم خارجية
const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700", "800"], display: "swap", variable: "--font-tajawal" });

export const metadata: Metadata = {
  // عنوان الموقع الفعلي: منه تُبنى روابط صورة المشاركة والروابط الأساسية
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://tarbawye.com")
  ),
  title: "تربوي | الإعداد المهني للمعلم",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  // صورة تظهر عند مشاركة أي رابط من الموقع في لينكدإن وإكس وواتساب
  openGraph: { siteName: "تربوي", locale: "ar_AR", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "تربوي: استعد لاختبار المعلمين وأنت تفهم" }] },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  other: {
    // حظر نهائي على ترجمة الصفحة آليًا — المترجم التلقائي يشوّه النص العربي تمامًا
    google: "notranslate",
    // إثبات ملكية الموقع لـ AdSense
    "google-adsense-account": ADSENSE_CLIENT,
  },
  description:
    "موقع عربي مجاني للمعلمين: استراتيجيات التدريس والتعلم النشط، وإدارة الصف، والتقويم، ونظريات التعلم، مع بنك أسئلة واختبارات محاكية للرخصة المهنية.",
  applicationName: "تربوي",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "تربوي",
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/icons/icon-192-v4.png", sizes: "192x192", type: "image/png" }, { url: "/icons/icon-512-v4.png", sizes: "512x512", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: "/icons/apple-touch-icon-v4.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" translate="no" className={`notranslate ${tajawal.variable}`} suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
        {/* إن تعذّر تحميل جزء من نسخة قديمة بعد تحديث التطبيق، يُعاد التحميل تلقائيًّا مرة واحدة بدل شاشة الخطأ */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var R=/ChunkLoadError|Loading chunk|Failed to load chunk|dynamically imported module|Importing a module script failed/i;function h(m){try{if(!R.test(m)||sessionStorage.getItem("turbawy-auto-reload"))return;sessionStorage.setItem("turbawy-auto-reload","1");location.reload();}catch(e){}}addEventListener("error",function(e){h((e&&e.message)||"")},true);addEventListener("unhandledrejection",function(e){var r=e&&e.reason;h((r&&(r.name+" "+r.message))||String(r))});})();`,
          }}
        />
      </head>
      <body className="antialiased bg-background text-foreground font-sans">
        <ClientMonitor />
        <Providers>{children}</Providers>
        <Toaster />
        {/* إحصاءات الزوار: تُحمَّل بعد ظهور الصفحة فلا تبطئها */}
        {process.env.NODE_ENV === "production" && GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
