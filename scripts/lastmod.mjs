// يحسب تاريخ آخر تعديل حقيقي لكل صفحة من تاريخ git، ويحفظه في src/lib/lastmod.json لخريطة الموقع.
// المفاهيم: تاريخ آخر تغيير في نص المفهوم أو شرحه المعمّق (بمقارنة بصمته بين الإصدارات).
// الصفحات: تاريخ آخر إيداع لملف الصفحة. إن كان السجل مقتطعًا يبقى ما في الملف المحفوظ كما هو.
import { execFileSync } from "child_process";
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "fs";
import { createHash } from "crypto";
import path from "path";

const OUT = "src/lib/lastmod.json";
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 30, stdio: ["ignore", "pipe", "ignore"] });
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : { base: null, concepts: {}, hashes: {}, files: {} };
prev.cmp ??= {}; prev.cmpHashes ??= {};

let shallow = true;
try { shallow = git("rev-parse", "--is-shallow-repository").trim() === "true"; } catch {}
if (shallow) { console.log("lastmod: سجل git مقتطع، يبقى الملف المحفوظ"); process.exit(0); }

const head = git("rev-parse", "HEAD").trim();
const DATA = ["public/data/qbank.json", "content/concept-depth.json"];
const range = prev.base ? `${prev.base}..HEAD` : "HEAD";
const commits = git("log", "--reverse", "--format=%H %cs", range, "--", ...DATA).trim().split("\n").filter(Boolean).map((l) => l.split(" "));
const show = (sha, f) => { try { return JSON.parse(git("show", `${sha}:${f}`)); } catch { return null; } };
let depth = null;
for (const [sha, day] of commits) {
  const bank = show(sha, DATA[0]);
  depth = show(sha, DATA[1]) ?? depth;
  if (!bank?.concepts) continue;
  for (const c of bank.concepts) {
    const h = createHash("md5").update(JSON.stringify(c) + JSON.stringify(depth?.[c.id] ?? "")).digest("hex").slice(0, 10);
    if (prev.hashes[c.id] !== h) { prev.hashes[c.id] = h; prev.concepts[c.id] = day; }
  }
}
// المقارنات: بصمة كل مقارنة (نصها في ملفي البيانات وشرحها المعمّق) تُقارَن بين الإيداعات
const CMP = ["src/lib/comparisons.ts", "src/lib/comparisons-more.ts"], CMPD = "content/comparison-depth.json";
const cmpCommits = git("log", "--reverse", "--format=%H %cs", range, "--", ...CMP, CMPD).trim().split("\n").filter(Boolean).map((l) => l.split(" "));
const raw = (sha, f) => { try { return git("show", `${sha}:${f}`); } catch { return ""; } };
let cdepth = null;
for (const [sha, day] of cmpCommits) {
  cdepth = show(sha, CMPD) ?? cdepth;
  for (const f of CMP) {
    const txt = raw(sha, f);
    const parts = txt.split(/(?=\bslug:\s*")/).slice(1);
    for (const b of parts) {
      const slug = /^slug:\s*"([^"]+)"/.exec(b)?.[1];
      if (!slug) continue;
      const h = createHash("md5").update(b.replace(/\s+/g, " ") + JSON.stringify(cdepth?.[slug] ?? "")).digest("hex").slice(0, 10);
      if (prev.cmpHashes[slug] !== h) { prev.cmpHashes[slug] = h; prev.cmp[slug] = day; }
    }
  }
}
// ملفات الصفحات والبيانات
const files = new Set(["src/lib/specialties.ts", "src/lib/comparisons.ts", "src/lib/comparisons-more.ts", "src/lib/site-problems.ts", "src/lib/topics.ts", "src/lib/site-nav.ts"]);
const walk = (d) => { for (const n of readdirSync(d)) { const p = path.join(d, n); if (statSync(p).isDirectory()) walk(p); else if (n === "page.tsx") files.add(p); } };
walk("src/app/(site)");
for (const f of files) { const d = git("log", "-1", "--format=%cs", "--", f).trim(); if (d) prev.files[f] = d; }
prev.base = head;
writeFileSync(OUT, JSON.stringify(prev));
console.log(`lastmod: ${Object.keys(prev.concepts).length} مفهومًا، ${Object.keys(prev.files).length} ملفًا`);
