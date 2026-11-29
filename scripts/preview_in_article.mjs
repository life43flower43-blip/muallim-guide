// معاينة محلية: نهاية صفحة المقال (العنوان + الصورة + المراجع) بنفس ستايل الموقع
import { readFileSync } from "fs";
import { chromium } from "playwright";

const b64 = (f) => readFileSync(`/home/z/my-project/scripts/fonts/${f}`).toString("base64");
const fontFace = (w, f) => `@font-face{font-family:'Tajawal';font-weight:${w};src:url(data:font/ttf;base64,${b64(f)}) format('truetype');}`;

const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
${fontFace(400, "Tajawal-Regular.ttf")}
${fontFace(500, "Tajawal-Medium.ttf")}
${fontFace(700, "Tajawal-Bold.ttf")}
${fontFace(800, "Tajawal-ExtraBold.ttf")}
*{margin:0;padding:0;box-sizing:border-box}
body{background:#F7FAF8;font-family:'Tajawal',sans-serif}
.card{width:760px;margin:24px auto;background:#fff;border:1px solid #E2ECE6;border-radius:16px;padding:32px}
.faq p{font-size:16px;line-height:2.05;color:#24403A;margin:16px 0}
.faq b{color:#14302A}
h2{font-size:22px;font-weight:800;color:#14302A;margin:36px 0 12px}
img{width:100%;height:auto;border-radius:16px;margin:24px 0;display:block}
.refs{background:#F7FAF8;border-radius:16px;padding:20px;margin-top:32px}
.refs h2{margin:0 0 8px;font-size:17px}
.refs ol{font-size:13.5px;line-height:1.9;color:#4A6158;padding-right:20px}
.note{font-size:13px;line-height:1.9;color:#6B8077;margin-top:16px}
</style></head><body>
<div class="card">
  <div class="faq">
    <h2>أسئلة شائعة</h2>
    <p><b>هل الغيرة بين الإخوة طبيعية؟</b><br>نعم؛ هي علامة اهتمام الطفل بالحب لا خلل أخلاقي، وتخف مع الاطمئنان اليومي والقواعد العادلة الثابتة ووقت الوالدين الفردي لكل طفل.</p>
  </div>
  <h2>الفكرة في صورة</h2>
  <img src="sibling-jealousy.png" alt="معاينة">
  <div class="refs">
    <h2>المراجع</h2>
    <ol><li>Dunn, J., & Kendrick, C. (1982). Siblings: Love, Envy, and Understanding. Harvard University Press.</li><li>Adler, A. (1927). Understanding Human Nature. Greenberg.</li></ol>
  </div>
  <p class="note">راجعه: ... كيف نعد المحتوى ونراجعه. لاحظت خطأ؟ أخبرنا.</p>
</div>
</body></html>`;

import { writeFileSync } from "fs";
writeFileSync("/tmp/render/preview.html", html, "utf8");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 820, height: 1500 }, deviceScaleFactor: 1 });
await page.goto("file:///tmp/render/preview.html", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: "/home/z/my-project/download/معاينة-داخل-المقال.png", fullPage: true });
await browser.close();
console.log("✓ preview saved");
