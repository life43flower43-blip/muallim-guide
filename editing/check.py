# الاستعمال من جذر المستودع: python3 editing/check.py content/articles $(cat editing/round-1.txt)
import re, sys, os, collections
D = sys.argv[1]; mine = {f[:-3] for f in os.listdir(D) if f.endswith('.md')}
names = {l.split(',')[0] for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'links.csv'), encoding='utf-8')}
CATS = ["التدريس وإدارة الصف","نظريات التعلم","علم نفس الطفل والمراهق","الرخصة والتوظيف","التقويم والقياس","المعلم ومهنته","الأسرة والتربية في البيت","التربية الخاصة","التقنية والذكاء الاصطناعي"]
seen = collections.defaultdict(set); heads = collections.Counter(); bad = 0
todo = sys.argv[2:] or sorted(mine)
for s in todo:
    t = open(f'{D}/{s}.md', encoding='utf-8').read(); e = []
    m = re.match(r'---\n(.*?)\n---\n', t, re.S)
    if not m: print(s, ': رأس الملف مفقود'); bad += 1; continue
    f = lambda k: (re.search(rf'^{k}:\s*"?(.*?)"?\s*$', m[1], re.M) or ['', ''])[1]
    body = t[m.end():]; text, _, refs = body.partition('## المراجع')
    if f('category') not in CATS: e.append('تصنيف خاطئ: ' + f('category'))
    if f('date') != 'PENDING': e.append('التاريخ ليس PENDING')
    if not 70 <= len(f('description')) <= 155: e.append(f"الوصف {len(f('description'))} حرفًا (70-155)")
    if len(f('seoTitle') or f('title')) > 60: e.append('عنوان جوجل أطول من 60 حرفًا')
    links = re.findall(r'\]\(/articles/([^)#?]+)\)', text)
    if not 2 <= len(links) <= 4: e.append(f'روابط داخلية: {len(links)} (2-4)')
    e += ['رابط مكسور: ' + l for l in links if l not in names]
    items = [l for l in refs.splitlines() if l.strip().startswith('- ')]
    if not 3 <= len(items) <= 6: e.append(f'مراجع: {len(items)} (3-6)')
    e += ['مرجع بلا رابط: ' + l[:50] for l in items if 'http' not in l]
    if re.search(r'\n\s*\n\s*\n', text.strip()): e.append('سطر فارغ مضاعف (فقرة ملصقة؟)')
    if re.search(r'تخيّلي|جرّبي|اسألي|لاحظي', text) and re.search(r'(^|\s)(تخيّل|جرّب|اسأل|انتبه|لاحظ|راقب)\s', text): e.append('خطاب مؤنث ومذكر معًا')
    if 'اختبر فهمك' in text: e.append('أسئلة داخل المقال: احذفها')
    if re.search(r'هذا المقال', text): e.append('يصف المقال من داخله')
    if re.search(r'فلسطين|غزة|إسرائيل', text): e.append('موضوع ممنوع')
    for h in re.findall(r'^##+ (.+)$', text, re.M): heads[h] += 1
    for x in re.split(r'[.؟!\n]', text):
        if len(x.strip()) > 45: seen[x.strip()].add(s)
    if e: bad += 1; print(s, ':', ' | '.join(e))
for x, w in seen.items():
    if len(w) > 1: print('جملة مكررة في', sorted(w), ':', x[:70])
for h, n in heads.most_common():
    if n > max(2, len(todo) // 5): print(f'عنوان متكرر {n} مرة:', h)
print(f'\n{len(todo) - bad} من {len(todo)} بلا ملاحظات')
