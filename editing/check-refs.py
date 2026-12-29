# python3 editing/check-refs.py  : يقارن كل مقال في round-3.csv بنسخته على main
import csv, re, subprocess
bad = 0; todo = 0
none = {l.strip() for l in open('editing/no-refs-needed.txt', encoding='utf-8')} if __import__('os').path.exists('editing/no-refs-needed.txt') else set()
for r in csv.DictReader(open('editing/round-3.csv', encoding='utf-8')):
    s = r['slug']; p = f'content/articles/{s}.md'; e = []
    new = open(p, encoding='utf-8').read(); old = subprocess.run(['git', 'show', f'origin/main:{p}'], capture_output=True, text=True).stdout
    head = lambda t: re.match(r'---\n(.*?)\n---', t, re.S)[1]
    if head(new) != head(old): e.append('رأس الملف تغيّر')
    text, _, refs = new.partition('## المراجع')
    if [h for h in re.findall(r'^## .+$', text, re.M)] != [h for h in re.findall(r'^## .+$', old.partition('## المراجع')[0], re.M)]: e.append('عناوين الأقسام تغيّرت')
    if s in none: continue
    items = [l for l in refs.splitlines() if l.startswith('- ')]
    if not items: todo += 1; continue
    if not 2 <= len(items) <= 6: e.append(f'مراجع: {len(items)} (2-6)')
    e += ['مرجع بلا رابط: ' + l[:50] for l in items if 'http' not in l]
    if e: bad += 1; print(s, ':', ' | '.join(e))
print(f'باقٍ بلا مراجع: {todo} | فيه ملاحظات: {bad}')
