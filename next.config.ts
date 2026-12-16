import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // رقم النسخة مضمّن في التطبيق، ليعرف أن نسخة أحدث نُشرت فيعيد التحميل
  env: { NEXT_PUBLIC_BUILD_ID: process.env.VERCEL_GIT_COMMIT_SHA || "dev" },
  // على كلاودفلير: الموقع ملفات ثابتة (STATIC_EXPORT=1)، والواجهة البرمجية في عامل منفصل
  output: process.env.STATIC_EXPORT ? "export" : "standalone",
  ...(process.env.STATIC_EXPORT ? { images: { unoptimized: true }, trailingSlash: false } : {}),
  // صفحة البحث تعمل وقت الطلب وتقرأ المقالات وبنك المفاهيم من الملفات
  outputFileTracingIncludes: { "/search": ["./content/articles/**", "./public/data/qbank.json"], "/**": ["./content/articles/**"], "/api/cron/telegram": ["./content/articles/**", "./public/data/qbank.json"] },
  /* config options here */
  // أي خطأ في الأنواع يوقف البناء بدل أن يصل إلى المستخدمين
  typescript: {
    ignoreBuildErrors: false,
  },
  poweredByHeader: false,
  // ترويسات أمان لكل الصفحات: منع تضمين الموقع في مواقع أخرى، ومنع تخمين نوع الملف، وإجبار الاتصال الآمن
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          // سياسة محتوى لا تقيّد السكربتات (الإعلانات وأدوات القياس تحتاجها)، لكنها تمنع التضمين في مواقع أخرى،
          // وتغيير عنوان الأساس، وإضافات object، وإرسال النماذج إلى مواقع غريبة، وتحمّل كل شيء عبر https
          // عزل نافذة الموقع عن النوافذ المفتوحة منه (مع إبقاء نوافذ تسجيل الدخول المنبثقة تعمل)
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          // سياسة السكربتات الكاملة (تسمح بنطاقات AdSense والقياس ويوتيوب) في وضع المراقبة: تُسجّل المخالفات في الكونسول دون حجب، ثم تُفرض بعد التأكد
          { key: "Content-Security-Policy-Report-Only", value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://www.googletagmanager.com https://*.google.com https://*.gstatic.com https://*.doubleclick.net https://adservice.google.com https://*.adtrafficquality.google https://www.youtube.com https://s.ytimg.com https://accounts.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://*.google-analytics.com https://www.googletagmanager.com https://accounts.google.com; frame-src https://www.youtube.com https://www.youtube-nocookie.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://accounts.google.com; media-src 'self' https: blob:; worker-src 'self' blob:; manifest-src 'self'; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self' https://accounts.google.com" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests" },
        ],
      },
    ];
  },
  reactStrictMode: false,
};

export default nextConfig;
