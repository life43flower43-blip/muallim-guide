// يولّد نسخًا WebP بعرضين (400 و800) لكل غلاف في public/covers، ولا يعيد ما وُلّد سابقًا
import sharp from "sharp";
import { readdirSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "covers");
if (!existsSync(dir)) process.exit(0);
let n = 0;
for (const f of readdirSync(dir)) {
  if (!f.endsWith(".jpg")) continue;
  const src = path.join(dir, f);
  for (const w of [400, 800]) {
    const out = path.join(dir, f.replace(/\.jpg$/, `-${w}.webp`));
    if (existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) continue;
    await sharp(src).resize({ width: w }).webp({ quality: 72 }).toFile(out);
    n++;
  }
}
console.log("covers webp:", n);
