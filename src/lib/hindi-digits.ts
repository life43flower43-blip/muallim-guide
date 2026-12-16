// توحيد الأرقام في متن المقال على الأرقام الهندية (١٢٣): يُطبَّق عند العرض فقط، ولا يمس الروابط ولا الشيفرة.
// الفقرة التي فيها حروف لاتينية (مرجع أجنبي أو معادلة بصيغة لاتينية) تبقى كما كُتبت.
type Node = { type: string; value?: string; children?: Node[] };

const DIG = "٠١٢٣٤٥٦٧٨٩";
const conv = (s: string) => s.replace(/[0-9]/g, (d) => DIG[Number(d)]);

function hasLatin(n: Node): boolean {
  if (typeof n.value === "string" && /[A-Za-z]/.test(n.value)) return true;
  return (n.children ?? []).some(hasLatin);
}

function walk(n: Node) {
  if (n.type === "code" || n.type === "inlineCode") return;
  if (n.type === "paragraph" || n.type === "tableCell" || n.type === "heading") {
    if (hasLatin(n)) return;
  }
  if (n.type === "text" && typeof n.value === "string") n.value = conv(n.value);
  n.children?.forEach(walk);
}

export function remarkHindiDigits() {
  return (tree: Node) => walk(tree);
}
