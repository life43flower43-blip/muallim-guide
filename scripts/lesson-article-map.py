# يبني ربط الدروس بالمقالات بقاعدة واحدة: يُربط الدرس بمقال فقط إذا كان المقال يشرح الموضوع نفسه.
import csv,re,glob,sys,collections,random
STOP=set('في من على إلى عن مع بين أو و ما هو هي ذو ذات لا كيف لماذا هل أن إن'.split())
GEN=set('تعليم تعلم طالب معلم صف مدرس تربي علم مفهوم انواع نوع اساس طريق استراتيجي نموذج نظري مهار تقويم قياس اختبار تدريس سلوك طفل اطفال'.split())
def stem(w):
    w=re.sub('[\u064b-\u0652ـ]','',w); w=w.replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي')
    if w.startswith('وال'): w=w[1:]
    for p in ('بال','لل','كال','فال'): 
        if w.startswith(p) and len(w)>len(p)+2: w=w[len(p):]
    if w.startswith('ال') and len(w)>4: w=w[2:]
    for s in ('ات','ون','ين','ان'):
        if w.endswith(s) and len(w)>len(s)+2: w=w[:-len(s)]; break
    w=re.sub('(ية|ي)$','ي',w); w=re.sub('[ةه]$','',w)
    return w
def toks(t): return [stem(w) for w in re.split(r'[\s:؟،()\-–—/«»"،,.؛]+',t) if w and w not in STOP]
def contig(a,b):  # a contiguous in b
    n=len(a)
    return n>0 and any(b[i:i+n]==a for i in range(len(b)-n+1))
arts={}
for f in glob.glob('content/articles/*.md'):
    s=open(f,encoding='utf-8').read(); m=re.match(r'---\n(.*?)\n---\n',s,re.S)
    fm=dict(re.findall(r'^(\w+):\s*(.*)$',m.group(1),re.M)); slug=f.split('/')[-1][:-3]
    heads=[fm.get('title','').split(':')[0].split('؟')[0], fm.get('seoTitle','').split(':')[0].split('؟')[0]]
    tags=[t.strip() for t in re.split('[،,]',fm.get('tags',''))if t.strip()]
    arts[slug]=dict(title=fm.get('title',''),heads=heads,tags=tags,cat=fm.get('category',''),date=fm.get('date',''))
def heads_of(a):
    return [t for t in (toks(h) for h in a['heads']) if len(t)>=2]
APH={k:heads_of(v) for k,v in arts.items()}
lessons=[]
for x in list(csv.reader(open('docs/lessons-to-article.csv',encoding='utf-8-sig')))[1:]:
    lessons.append((x[0],x[1]))
res=[]
for title,url in lessons:
    lt=toks(title); best=None
    for slug,hs in APH.items():
        a=arts[slug]; sc=0
        for h in hs:
            if contig(h,lt) and len(h)*2>=len(lt): sc=max(sc,len(h)*2+3)      # موضوع المقال هو موضوع الدرس
            if len(lt)>=2 and contig(lt,h) and len(lt)*2>=len(h): sc=max(sc,len(lt)*2+3)  # الدرس جزء رئيسي من موضوع المقال
        if sc and (best is None or sc>best[0]): best=(sc,slug)
    if best and best[0]>=7: res.append((title,url,best[1],best[0]))
cnt=collections.Counter(r[2] for r in res)
out=[]
byart=collections.defaultdict(list)
for r in res: byart[r[2]].append(r)
for s,l in byart.items():
    l.sort(key=lambda r:-r[3]); out+=l[:10]
print(len(res),len(out),len(byart),file=sys.stderr)
w=csv.writer(open(sys.argv[1],'w',encoding='utf-8-sig',newline=''))
w.writerow(['الدرس','رابطه','المقال','عنوان المقال','درجة التطابق'])
for t,u,s,sc in sorted(out,key=lambda r:(r[2],-r[3])): w.writerow([t,u,'/articles/'+s,arts[s]['title'],sc])
