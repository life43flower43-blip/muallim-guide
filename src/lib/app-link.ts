/**
 * ما طلبه رابط يفتح التطبيق: open لقسم، وconcept لمفهوم، وtab لتبويب.
 * صفحات الموقع تكتبه بعد # (‎/app#concept=D914‎) حتى لا تعدّ جوجل كل زر صفحة مستقلة،
 * وتبقى صيغة ? مقبولة للروابط القديمة واختصارات التطبيق والإشعارات.
 */
export function appLinkParams(): URLSearchParams {
  const q = new URLSearchParams(window.location.search);
  const h = window.location.hash;
  if (/^#(open|concept|tab)=/.test(h)) new URLSearchParams(h.slice(1)).forEach((v, k) => q.set(k, v));
  return q;
}
