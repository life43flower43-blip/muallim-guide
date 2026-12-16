#!/usr/bin/env bash
# بناء الموقع لكلاودفلير: نسخة ثابتة كاملة في out/، ومسارات /api و/connect يخدمها worker/api.ts
set -euo pipefail
cd "$(dirname "$0")/.."

# فيديوهات يوتيوب المرفوعة تلقائيًا تظهر في مقالاتها (المعرّفات في فرع yt-state)
git fetch -q origin yt-state 2>/dev/null && git show origin/yt-state:ids > yt/ids.json 2>/dev/null || echo '{}' > yt/ids.json
node scripts/yt-site-videos.mjs || echo '{}' > src/lib/yt-auto-videos.json

node scripts/lastmod.mjs || true
node scripts/cover-webp.mjs
node scripts/split-bank.mjs
node scripts/cf-routes.mjs

# مسارات الخادم لا تدخل النسخة الثابتة: تُنقل جانبًا أثناء البناء ثم تعود
ASIDE=$(mktemp -d)
restore() { for d in api connect; do [ -d "$ASIDE/$d" ] && rm -rf "src/app/$d" && mv "$ASIDE/$d" "src/app/$d"; done; rm -rf "$ASIDE"; }
trap restore EXIT
mv src/app/api "$ASIDE/api"
mv src/app/connect "$ASIDE/connect"

rm -rf out .next
STATIC_EXPORT=1 NEXT_PUBLIC_BUILD_ID="${NEXT_PUBLIC_BUILD_ID:-${GITHUB_SHA:-}}" npx next build
restore
trap - EXIT

# ملفات التنقل المسبق (.txt) لا تلزم: عند غيابها ينتقل المتصفح بتحميل الصفحة كاملة.
# حذفها يُبقي عدد الملفات بعيدًا عن حد كلاودفلير المجاني (٢٠ ألف ملف)
find out -name '*.txt' ! -path 'out/ads.txt' ! -path 'out/robots.txt' -delete
find out -type d -empty -delete

cat > out/_headers <<'H'
/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=63072000; includeSubDomains
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Cross-Origin-Opener-Policy: same-origin-allow-popups
  Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://www.googletagmanager.com https://*.google.com https://*.gstatic.com https://*.doubleclick.net https://adservice.google.com https://*.adtrafficquality.google https://www.youtube.com https://s.ytimg.com https://accounts.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://*.google-analytics.com https://www.googletagmanager.com https://accounts.google.com; frame-src https://www.youtube.com https://www.youtube-nocookie.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://accounts.google.com; media-src 'self' https: blob:; worker-src 'self' blob:; manifest-src 'self'; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self' https://accounts.google.com
  Content-Security-Policy: frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/sw.js
  Cache-Control: no-cache

/wd/*
  Cache-Control: no-store
H

echo "files: $(find out -type f | wc -l)"
