// أسئلة لا يكشف طول الخيار جوابها: في نحو ستين بالمئة من أسئلة البنك يكون الجواب الصحيح أطول الخيارات،
// فينجح من يختار الأطول دائمًا. هنا نخلط الأسئلة بحيث لا تزيد هذه الحالة على سؤال من كل أربعة،
// وهي النسبة التي تأتي بالمصادفة، إلى أن تُعاد صياغة خياراتها.
type Q = { type?: string; options: { text: string; isCorrect: boolean }[] };

/** الجواب الصحيح أطول من كل الخيارات الأخرى */
export function lengthGivesAway(q: Q): boolean {
  if (q.options.length < 3) return false;
  const right = q.options.find((o) => o.isCorrect);
  return !!right && q.options.every((o) => o === right || o.text.length < right.text.length);
}

/** الأسئلة نفسها بترتيب عادل: ثلاثة لا يكشفها الطول، ثم واحد على الأكثر يكشفه */
export function fairOrder<T extends Q>(questions: T[]): T[] {
  const plain = questions.filter((q) => !lengthGivesAway(q));
  const long = questions.filter(lengthGivesAway);
  const out: T[] = [];
  while (plain.length) {
    out.push(...plain.splice(0, 3));
    const q = long.shift();
    if (q) out.push(q);
  }
  return out;
}
