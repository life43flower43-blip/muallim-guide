// التحويلات الدائمة (٣٠١) للصفحات المدموجة: كل عنوان قديم يذهب مباشرة إلى الدليل الأخير، بلا سلاسل.
// تُكتب في out/_redirects وقت البناء. تشغيله مع --list يطبع القائمة وحدها.
import { readFileSync, writeFileSync } from "node:fs";
const j = (p) => JSON.parse(readFileSync(p, "utf8"));
const course = Object.fromEntries(j("public/data/qbank.json").concepts.map((c) => [c.id, c.courseId]));
const to = Object.fromEntries(Object.entries(j("content/merged-lessons.json")).map(([k, v]) => [k, v[1]]));
for (const [anchor, g] of Object.entries(j("content/topic-groups.json"))) for (const id of g.members) to[id] = anchor;
const last = (id) => { const seen = new Set(); while (to[id]) { if (seen.has(id)) throw new Error(`حلقة تحويل: ${id}`); seen.add(id); id = to[id]; } return id; };
const url = (id) => { if (!course[id]) throw new Error(`درس غير موجود: ${id}`); return `/learn/${course[id]}/${id}`; };
const folded = j("content/folded-pages.json");
const rules = [
  ...Object.keys(to).map((id) => [url(id), url(last(id))]),
  ...Object.entries(folded.comparisons).map(([s, id]) => [`/comparisons/${s}`, url(last(id))]),
  ...Object.entries(folded.problems).map(([s, id]) => [`/classroom-problems/${s}`, url(last(id))]),
];
const old = readFileSync("public/_redirects", "utf8").split("\n").filter((l) => l.startsWith("/")).length;
if (rules.length + old > 2000) throw new Error(`عدد التحويلات ${rules.length + old} أكبر من حد كلاودفلير`);
if (process.argv.includes("--list")) console.log(rules.map((r) => r.join(" ")).join("\n"));
else {
  // القواعد التي فيها * في آخر الملف: كلاودفلير يحسب كل ما بعدها متغيرًا، وحده 100
  const kept = readFileSync("public/_redirects", "utf8").split("\n");
  const wild = kept.filter((l) => l.startsWith("/") && l.includes("*"));
  writeFileSync("out/_redirects", [...kept.filter((l) => !wild.includes(l)), "# صفحات مدموجة في أدلة أشمل", ...rules.map(([a, b]) => `${a} ${b} 301`), ...wild, ""].join("\n"));
  console.log(`redirects: ${rules.length}`);
}
