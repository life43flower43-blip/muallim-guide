// مولّد صور «الفكرة في صورة» لمقالات تربوي: HTML→PNG بخط Tajawal وألوان الموقع
// المقاس 1200×1500، الألوان: #168477 و #79BFB3 و #C5E5DF والنص أسود
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, join } from "path";
import { chromium } from "playwright";

const SCRIPTS = "/home/z/my-project/scripts";
const FONTS = join(SCRIPTS, "fonts");
const SPEC = JSON.parse(readFileSync(join(SCRIPTS, "article_summaries_spec.json"), "utf8")).articles;
const OUT_DIR = process.argv[2] ?? join(SCRIPTS, "out-summaries");

const W = 1200, H = 1500, PAD = 64;
const C = { primary: "#168477", mid: "#79BFB3", light: "#C5E5DF", text: "#000000" };

const AR_DIGITS = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

const b64 = (f) => readFileSync(join(FONTS, f)).toString("base64");
const fontFace = (w, file) =>
  `@font-face{font-family:'Tajawal';font-weight:${w};src:url(data:font/ttf;base64,${b64(file)}) format('truetype');}`;

// حجم خط العنوان بحسب طوله
function titleSize(t) {
  const n = t.length;
  if (n <= 52) return 46;
  if (n <= 64) return 42;
  if (n <= 78) return 38;
  return 34;
}

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function htmlFor(a) {
  const ts = titleSize(a.title);
  // عند 7 عناصر أو أكثر: تخفيف الكثافة لاستعادة التنفس البصري
  const dense = a.elements.length >= 7;
  const GAP = dense ? 18 : 26;
  const CARD_PAD = dense ? "16px 28px" : "20px 30px";
  const CARD_FS = dense ? 26 : 28;
  const steps = a.elements
    .map((e, i) => {
      const rest = e.rest ? `<span class="rest">${esc(e.rest)}</span>` : "";
      return `      <div class="step">
        <div class="badge">${AR_DIGITS[i]}</div>
        <div class="card"><p><b>${esc(e.lead)}</b>${rest ? " " + rest : ""}</p></div>
      </div>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="utf-8">
<style>
${fontFace(400, "Tajawal-Regular.ttf")}
${fontFace(500, "Tajawal-Medium.ttf")}
${fontFace(700, "Tajawal-Bold.ttf")}
${fontFace(800, "Tajawal-ExtraBold.ttf")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px}
body{background:#FFFFFF;font-family:'Tajawal',sans-serif;color:${C.text};-webkit-font-smoothing:antialiased}
.page{position:relative;width:${W}px;height:${H}px;padding:58px ${PAD}px 0;display:flex;flex-direction:column;overflow:hidden}
.topbar{position:absolute;top:0;right:0;left:0;height:14px;background:${C.primary}}
.deco1{position:absolute;top:-130px;left:-130px;width:340px;height:340px;border-radius:50%;background:${C.light};opacity:.45}
.deco2{position:absolute;top:-60px;left:-60px;width:150px;height:150px;border-radius:50%;background:${C.mid};opacity:.25}
.deco3{position:absolute;bottom:-110px;right:-110px;width:280px;height:280px;border-radius:50%;background:${C.light};opacity:.5}
.header{position:relative;z-index:1}
.kicker{display:inline-block;background:${C.primary};color:#fff;font-weight:700;font-size:23px;line-height:1;padding:12px 26px;border-radius:999px}
h1{font-weight:800;font-size:${ts}px;line-height:1.55;margin-top:20px;color:${C.text}}
.underline{width:132px;height:6px;border-radius:4px;background:${C.mid};margin-top:18px}
.steps{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;gap:${GAP}px;margin-top:14px;z-index:1}
.spine{position:absolute;top:24px;bottom:24px;right:${PAD + 29 - 2}px;width:4px;border-right:4px dashed ${C.mid}}
.step{display:flex;align-items:center;gap:22px}
.badge{width:58px;height:58px;border-radius:50%;background:${C.primary};color:#fff;font-weight:800;font-size:27px;display:flex;align-items:center;justify-content:center;flex-shrink:0;position:relative;z-index:2;box-shadow:0 0 0 6px #FFFFFF}
.card{flex:1;background:${C.light};border-radius:20px;padding:${CARD_PAD}}
.card p{font-size:${CARD_FS}px;line-height:1.75;font-weight:500;color:${C.text}}
.card b{font-weight:800}
.footer{position:relative;z-index:1;padding:24px 0 34px;display:flex;flex-direction:column;align-items:center;gap:12px}
.footer .line{width:100%;height:2px;background:${C.light}}
.footer .brand{font-weight:800;font-size:25px;color:${C.primary};letter-spacing:.5px}
</style>
</head>
<body>
<div class="page">
  <div class="topbar"></div>
  <div class="deco1"></div><div class="deco2"></div><div class="deco3"></div>
  <header class="header">
    <span class="kicker">الفكرة في صورة</span>
    <h1>${esc(a.title)}</h1>
    <div class="underline"></div>
  </header>
  <main class="steps">
    <div class="spine"></div>
${steps}
  </main>
  <footer class="footer">
    <div class="line"></div>
    <div class="brand">تربوي</div>
  </footer>
</div>
</body>
</html>`;
}

mkdirSync(OUT_DIR, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });

for (const a of SPEC) {
  const htmlPath = join(OUT_DIR, `${a.slug}.html`);
  const pngPath = join(OUT_DIR, `${a.slug}.png`);
  writeFileSync(htmlPath, htmlFor(a), "utf8");
  await page.goto("file://" + resolve(htmlPath), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: pngPath, clip: { x: 0, y: 0, width: W, height: H } });
  console.log("✓", a.slug, "->", pngPath);
}
await browser.close();
