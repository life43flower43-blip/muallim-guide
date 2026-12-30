// أسطر المقال كما كُتبت: السطر الجديد داخل الفقرة (حوار، سؤال وجوابه) يظهر سطرًا جديدًا،
// وخيارات السؤال «أ) ب) ج) د)» يظهر كل خيار منها في سطر، ولو كُتبت متتابعة. عند العرض فقط.
type Node = { type: string; value?: string; children?: Node[] };

const OPTION = /(?:^|\s)[أبجده]\)\s/g;
const BEFORE_OPTION = /\s+(?=[أبجده]\)\s)/g;

const textOf = (n: Node): string => n.value ?? (n.children ?? []).map(textOf).join("");

function split(n: Node, options: boolean): Node[] {
  if (n.type === "text" && typeof n.value === "string") {
    const v = options ? n.value.replace(BEFORE_OPTION, "\n") : n.value;
    return v.split(/[ \t]*\n[ \t]*/).flatMap((line, i): Node[] => [
      ...(i ? [{ type: "break" }] : []),
      ...(line ? [{ type: "text", value: line }] : []),
    ]);
  }
  if (n.children && n.type !== "paragraph") n.children = n.children.flatMap((c) => split(c, options));
  return [n];
}

function walk(n: Node) {
  if (n.type === "paragraph" && n.children) {
    const options = (textOf(n).match(OPTION) ?? []).length >= 3;
    n.children = n.children.flatMap((c) => split(c, options));
    return;
  }
  n.children?.forEach(walk);
}

export function remarkLineBreaks() {
  return (tree: Node) => walk(tree);
}
