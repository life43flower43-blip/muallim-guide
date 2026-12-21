// يبني src/lib/yt-auto-videos.json: فيديوهات يوتيوب المرفوعة تلقائيًا مرتبة بحسب المقال (من yt/ids.json وyt/article-map.json)
import fs from "node:fs";
const rd = (p, d) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return d; } };
const ids = rd("yt/ids.json", {});
const map = rd("yt/article-map.json", {});
const queue = rd("yt/queue.json", []);
const out = {};
// المسودات (خاص) لا تظهر في الموقع حتى تُنشر علنًا: نسأل يوتيوب إن كان الفيديو متاحًا للعامة
async function isPublic(id) {
  try { return (await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`)).ok; } catch { return false; }
}
for (const x of queue) {
  const v = ids[String(x.id)], slug = map[String(x.id)];
  if (!v || !v.yt || !slug) continue;
  if (v.draft && !(await isPublic(v.yt))) continue;
  const head = x.title.split(" | ")[0];
  (out[slug] ||= []).push({
    id: v.yt, title: head,
    description: "سؤال محلول من أسئلة الرخصة المهنية: " + head + " الإجابة مع سبب خطأ كل خيار.",
    uploadDate: v.date || "2026-12-01", duration: v.d || "PT50S",
  });
}
fs.writeFileSync("src/lib/yt-auto-videos.json", JSON.stringify(out, null, 1));
console.log("فيديوهات يوتيوب في المقالات:", Object.values(out).flat().length);
