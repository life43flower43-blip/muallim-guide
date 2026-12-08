// يولّد worker/routes.gen.ts: خريطة مسارات /api إلى ملفات route.ts، ليستعملها خادم كلاودفلير
import { readdirSync, statSync, writeFileSync } from "fs";
import path from "path";

const root = "src/app/api";
const found = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = path.join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f === "route.ts") found.push(p);
  }
})(root);
found.sort();
const lines = found.map((p, i) => `import * as r${i} from "../${p.replace(/\.ts$/, "")}";`);
const map = found.map((p, i) => `  "/${path.dirname(p).replace(/^src\/app\//, "")}": r${i},`);
writeFileSync(
  "worker/routes.gen.ts",
  `// مولَّد تلقائيًا من scripts/cf-routes.mjs — لا تعدّله يدويًا\n${lines.join("\n")}\n\nexport const ROUTES: Record<string, Record<string, unknown>> = {\n${map.join("\n")}\n};\n`
);
console.log(`routes: ${found.length}`);
