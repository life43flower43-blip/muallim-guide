import groups from "../../content/topic-groups.json";

// دروس تتناول الموضوع نفسه: دُمج شرحها الموسّع في الدرس المعتمد، ويُخبَر جوجل بأنه هو الصفحة المعتمدة
// حتى لا تتنافس صفحتان على البحث نفسه. تبقى الصفحة القديمة تعمل بشرح قصير ورابط، ولا يتغير أي عنوان.
// المفتاح: الدرس المدموج، والقيمة: [محور الدرس المعتمد، رقمه]
export const CONCEPT_CANONICAL: Record<string, [string, string]> = {
  R113: ["C1", "D2090"],
  D1514: ["G1", "C265"],
  D1752: ["M3", "C073"],
  D1475: ["M5", "D1805"],
  D1273: ["G1", "C267"],
  D1829: ["G1", "C267"],
  D1267: ["G1", "C263"],
  D2000: ["G1", "C263"],
  D1800: ["G1", "C263"],
  D1502: ["M3", "D1499"],
  NC005: ["M3", "C070"],
  N305: ["SE1", "N103"],
  D1630: ["M4", "C291"],
  D1608: ["M4", "C287"],
  C064: ["M1", "D925"],
  D963: ["M1", "D1006"],
  D1224: ["M1", "D923"],
  C266: ["M3", "D1513"],
  D1132: ["M2", "C043"],
  D1131: ["M2", "C042"],
  D1809: ["M3", "D1476"],
  D1604: ["M4", "C283"],
  D1603: ["M4", "C282"],
  D1225: ["M1", "D924"],
  D1222: ["M1", "D921"],
  D939: ["M1", "D921"],
  D980: ["M1", "D922"],
  D1270: ["G1", "C181"],
  D1804: ["G1", "C181"],
  D1607: ["M4", "C286"],
  D1601: ["M4", "C281"],
  D1606: ["M4", "C284"],
  D1681: ["M4", "C096"],
  C292: ["M4", "D1694"],
  C293: ["M4", "D1692"],
  D1644: ["M4", "C092"],
  D1690: ["M4", "C294"],
  L112: ["L1", "L114"],
  L113: ["L1", "L114"],
  N510: ["L1", "L114"],
  D1328: ["M1", "D926"],
  D2080: ["G1", "C497"],
  C009: ["M1", "D906"],
  C054: ["M1", "D902"],
  C030: ["M1", "D902"],
  L122: ["F1", "N501"],
  D2046: ["C1", "D2017"],
  D1753: ["C1", "D2036"],
  P102: ["M2", "D1331"],
  D1807: ["M3", "D1478"],
  C261: ["M3", "D1268"],
  D1801: ["M3", "D1268"],
  D1201: ["G1", "C179"],
  D1262: ["M1", "D1004"],
  D1798: ["G1", "C262"],
  D1802: ["G1", "C182"],
  D2093: ["G1", "C144"],
  D927: ["M3", "C065"],
  D1921: ["C1", "D2002"],
  D2072: ["C1", "D2065"],
};

/**
 * الموضوعات الكبيرة: دروس فرعية لموضوع واحد تُجمع في صفحة واحدة غنية (content/topic-groups.json).
 * course: محور الصفحة الجامعة، members: الدروس المضمومة، same: منها ما يكرر التعريف نفسه فلا يُعاد شرحه، title: عنوان الصفحة الجامعة إن احتاجت أوسع من عنوان درسها.
 */
type Group = { course: string; members: string[]; same: string[]; title?: string };
export const TOPIC_GROUPS = groups as Record<string, Group>;
for (const [anchor, g] of Object.entries(TOPIC_GROUPS)) for (const id of g.members) CONCEPT_CANONICAL[id] = [g.course, anchor];
// درس كان مدموجًا في درس انضم هو نفسه إلى صفحة أكبر: يشير مباشرة إلى الصفحة الأخيرة
for (const [from, [, to]] of Object.entries(CONCEPT_CANONICAL)) if (CONCEPT_CANONICAL[to]) CONCEPT_CANONICAL[from] = CONCEPT_CANONICAL[to];

/** عنوان الصفحة الجامعة */
export const topicTitle = (c: { id: string; title: string }) => TOPIC_GROUPS[c.id]?.title ?? c.title;

/** الدروس المدموجة في كل درس معتمد */
export const MERGED_INTO = new Map<string, string[]>();
for (const [from, [, to]] of Object.entries(CONCEPT_CANONICAL)) MERGED_INTO.set(to, [...(MERGED_INTO.get(to) ?? []), from]);
