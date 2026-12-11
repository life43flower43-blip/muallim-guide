# بناء فيديو من القالب: python3 build.py v1  (يحتاج ../voice/v1.wav و v1-words.txt)
import difflib, re, sys, json
sys.path.insert(0, '.')
from specs import S
try:
    from specs9 import S9
    S = S + S9
except Exception: pass
try:
    from specs10 import S10
    S = S + S10
except Exception: pass
try:
    from specs11 import S11
    S = S + S11
except Exception: pass
try:
    from specs12 import S12
    S = S + S12
except Exception: pass
from scenes import scene
try:
    from scenes10 import SC10
except Exception: SC10 = {}
try:
    from scenes11 import SC11
    SC10 = {**SC10, **SC11}
except Exception: pass
try:
    from scenes12 import SC12
    SC10 = {**SC10, **SC12}
except Exception: pass
_scene0 = scene
def scene(n):
    if n in SC10:
        return "\n".join(f' <path class="{c}" d="{d}"/>' for c, d in SC10[n]())
    return _scene0(n)

def norm(w):
    w = re.sub(r'[ً-ٰٟـ،؟.,!:؛]', '', w)
    for a, b in 'أا إا آا ىي ةه ؤو ئي'.split(): w = w.replace(a, b)
    return w
def ratio(a, b): return difflib.SequenceMatcher(None, norm(a), norm(b)).ratio()

def load(vid):
    W = []
    for l in open(f'../voice/{vid}-words.txt', encoding='utf-8'):
        p = l.split(None, 2)
        if len(p) == 3: W.append((float(p[0]), float(p[1]), p[2].strip()))
    return W

def find(W, word, start, thr=0.72):
    for i in range(start, len(W)):
        if ratio(W[i][2], word) >= thr: return i
    return None

def timings(s, W):
    T = {}; warn = []
    h1 = s['sit'].split()
    i = None
    for k in range(len(h1) - 1, len(h1) - 4, -1):   # آخر كلمة من الموقف
        i = find(W, h1[k], 0, 0.8)
        if i is not None: break
    if i is None: i = max(0, len(h1) - 1); warn.append('h1-end')
    T['q'] = W[min(i + 1, len(W) - 1)][0]
    stem_n = len(s['vstem'].split())
    pos = i + 1 + stem_n; T['opts'] = []
    j0 = find(W, s['vstem'].split()[-1], i + 1, 0.8)
    if j0 is not None and j0 <= i + stem_n + 2: pos = j0 + 1
    for o in s['opts']:
        j = find(W, o.split()[0], pos, 0.72)
        if j is None: warn.append('opt ' + o); j = pos
        T['opts'].append(W[j][0]); pos = j + 1
    c = find(W, 'اكتب', pos, 0.7); c = pos if c is None else c
    T['cm'] = W[c][0]
    k = find(W, 'الإجابة', c, 0.75)
    if k is None: warn.append('cut'); k = c + 6
    T['cut'] = W[k][0]
    kk = find(W, 'الصحيحة', k, 0.75); kk = k + 1 if kk is None else kk
    T['ok'] = W[min(kk + 1, len(W) - 1)][0]
    la = find(W, 'لأن', kk, 0.75); la = kk + 4 if la is None else la
    T['why'] = W[la][0]
    ws = []; p = la + 1
    for _ in range(3):
        j = None
        for q in range(p, len(W)):
            nw = norm(W[q][2])
            if nw.startswith('ليس') or nw.startswith('وليس') or ratio(W[q][2], 'ليس') >= 0.8: j = q; break
        if j is None: warn.append('wrong'); j = p
        ws.append(W[j][0]); p = j + 1
    T['wrong'] = ws
    r = find(W, 'تذكر', p, 0.75)
    if r is None:
        r = find(W, s['r2'].split()[0], p, 0.7)
        if r is None: warn.append('rem'); r = min(p + 8, len(W) - 10)
        else: r = max(p, r - 1)
    T['rem'] = W[r][0]
    e = find(W, 'تابعنا', r, 0.8); e = len(W) - 8 if e is None else e
    T['end'] = W[e][0]; T['dur'] = W[-1][1]
    return T, warn

def fs(txt, big, mid, small, a, b):
    n = len(txt); return big if n <= a else (mid if n <= b else small)

def build(vid):
    s = next(x for x in S if x['id'] == vid)
    W = load(vid); T, warn = timings(s, W)
    h = open('../whiteboard/q4-formative.html', encoding='utf-8').read()
    h = h.replace('transform:scale(.5) translate(0,10px)', 'transform:scale(.86) translate(0,-165px)')
    # المشهد
    a = h.index('<g id="g_board">'); b = h.index(' <path class="s" id="desk"')
    h = h[:a] + '<g id="g_sc">\n' + scene(s['scene']) + '\n </g>\n' + h[b:]
    h = h.replace(' <path class="s" id="desk" d="M60 830 H620"/>\n', '')
    # السؤال والخيارات
    h = re.sub(r'(id="q3"[^>]*>)[^<]*', r'\g<1>' + s['stem'], h)
    for i, (L, o) in enumerate(zip('أبجد', s.get('show', s['opts'])), 1):
        h = re.sub(rf'(id="o{i}"[^>]*>)[^<]*', rf'\g<1>{L}) {o}', h)
    # علامات الصح والخطأ حسب الإجابة الصحيحة
    ok = s['ok'] + 1; top = lambda i: 585 + 93 * (i - 1)
    sv = f' <path class="s b" id="tick" d="M90 {top(ok)+40} l26 28 l52 -62" style="stroke-width:9"/>\n'
    wr = [i for i in range(1, 5) if i != ok]
    for n, i in enumerate(wr, 1):
        sv += f' <path class="s r" id="w{n}" d="M95 {top(i)+20} l40 40 M135 {top(i)+20} l-40 40" style="stroke-width:7"/>\n'
    a = h.index(' <path class="s b" id="tick"'); b = h.index(' <g id="g_kid">')
    h = h[:a] + sv + h[b:]
    # ملاحظات الخطأ
    for n, (idn, t) in enumerate(zip(['nA', 'nB', 'nD'], s['wshort']), 1):
        f = fs(t, 33, 29, 26, 20, 26)
        h = re.sub(rf'<div class="t" id="{idn}" style="([^"]*)font-size:33px([^"]*)">[^<]*',
                   rf'<div class="t" id="n{n}" style="\1font-size:{f}px\2">{t}', h)
    # لوحة الشرح
    a = h.index('<div class="L" id="explain">'); b = h.index('<div class="L" id="rem">')
    ex = f'''<div class="L" id="explain">
 <svg viewBox="0 0 680 1240" width="680" height="1240">
  <path class="s b" id="top" d="M340 140 m-120 0 a120 120 0 1 0 240 0 a120 120 0 1 0 -240 0 M340 140 m-120 0" style="stroke-width:8"/>
  <path class="s b" id="tk1" d="M280 140 l42 46 l86 -104" style="stroke-width:12"/>
  <path class="s" id="pyr" d="M110 380 H570" style="stroke-width:5"/>
 </svg>
 <div class="t" id="e0" style="top:430px;right:50px;font-size:{fs(s.get('show', s['opts'])[s['ok']],50,44,38,16,22)}px;width:580px;color:#168477">✔ {s.get('show', s['opts'])[s['ok']]}</div>
 <div class="t" id="e1" style="top:530px;right:50px;font-size:40px;width:580px">{s['e1']}</div>
 <div class="t" id="e1b" style="top:594px;right:50px;font-size:40px;width:580px">{s['e1b']}</div>
 <div class="t" id="e2" style="top:690px;right:50px;font-size:{fs(s['e2'],38,34,30,24,30)}px;width:580px;color:#168477">{s['e2']}</div>
</div>

'''
    h = h[:a] + ex + h[b:]
    h = re.sub(r'(id="r2"[^>]*font-size:)42(px[^>]*>)[^<]*', lambda m: m.group(1) + str(fs(s['r2'], 42, 36, 32, 20, 27)) + m.group(2) + s['r2'], h)
    h = re.sub(r'(id="r3"[^>]*>)[^<]*', r'\g<1>' + s['r3'], h)
    # الخط الزمني
    cut = T['cut']; q = T['q']
    a = h.index('// ١ الموقف'); b2 = h.index('</script>', a)
    O = T['opts']
    tl = f'''// ١ الموقف
draw('#g_sc path',0.1,{max(2.5, q-1.3):.2f});
at({q-0.9:.2f},()=>$('scene').animate([{{rotate:'0deg'}},{{rotate:'-1deg'}},{{rotate:'0deg'}}],{{duration:800}}));
write('q3',{q:.2f},1.6);
{json.dumps([[i+1, round(t,2)] for i, t in enumerate(O)])}.forEach(([i,t])=>{{show('b'+i,t,'pop');write('o'+i,t+0.05,0.7)}});
draw('#g_kid path,#kN',{T['cm']-0.3:.2f},0.6); kid('kC',{T['cm']:.2f});
draw('#bub',{T['cm']:.2f},0.6); write('cm1',{T['cm']:.2f},0.6); write('cm2',{T['cm']+1.0:.2f},0.8);
atv(V({T['cm']+1.3:.2f}),()=>{{const p=$('timer');p.animate([{{strokeDashoffset:p.dataset.l}},{{strokeDashoffset:0}}],{{duration:(V(CUT)-V({T['cm']+1.3:.2f}))*1000,fill:'forwards'}})}});
fade(['bub','timer','cm1','cm2'],CUT);
draw('#tick',CUT+0.1,0.4); kid('kH',CUT+0.1); shake(CUT+0.1);
at({T['ok']:.2f},()=>{{$('b{ok}').style.borderColor='#168477';$('b{ok}').style.background='#16847718'}});
show('explain',{T['why']-0.3:.2f},'left'); draw('#top',{T['why']-0.2:.2f},0.6); draw('#tk1',{T['why']+0.3:.2f},0.5); draw('#pyr',{T['why']+0.5:.2f},0.4);
write('e0',{T['why']-0.1:.2f},0.8); write('e1',{T['why']+0.8:.2f},1.4); write('e1b',{T['why']+2.2:.2f},1.4); write('e2',{T['why']+3.6:.2f},1.6);
out('explain',{T['wrong'][0]-0.1:.2f},'right');
draw('#w1',{T['wrong'][0]:.2f},0.4); kid('kO',{T['wrong'][0]+0.03:.2f}); write('n1',{T['wrong'][0]+0.7:.2f},1.6);
draw('#w2',{T['wrong'][1]:.2f},0.4); kid('kC',{T['wrong'][1]+0.05:.2f}); write('n2',{T['wrong'][1]+0.7:.2f},1.4);
draw('#w3',{T['wrong'][2]:.2f},0.4); kid('kO',{T['wrong'][2]+0.05:.2f}); write('n3',{T['wrong'][2]+0.7:.2f},1.6); shake({T['wrong'][2]+0.05:.2f});
show('rem',{T['rem']-0.1:.2f},'pop'); draw('#bulb',{T['rem']:.2f},0.7); draw('#rays',{T['rem']+0.5:.2f},0.4); draw('#frame2',{T['rem']+0.1:.2f},0.7);
write('r1',{T['rem']:.2f},0.5); write('r2',{T['rem']+0.8:.2f},{max(1.5,T['end']-T['rem']-2.6):.2f}); write('r3',{T['end']-1.2:.2f},0.8);
show('end',{T['end']:.2f},'pop');
at({T['end']+0.1:.2f},()=>$('logo').animate([{{transform:'rotate(-12deg) scale(.6)'}},{{transform:'rotate(0) scale(1)'}}],{{duration:700,fill:'forwards',easing:'cubic-bezier(.3,1.5,.5,1)'}}));
at({T['end']+1.0:.2f},()=>$('sub').animate([{{transform:'scale(1)'}},{{transform:'scale(1.12)'}},{{transform:'scale(1)'}}],{{duration:600,iterations:3}}));
at({T['dur']+0.3:.2f},()=>setTimeout(()=>window.DONE=true,1200));
'''
    h = h[:a] + tl + h[b2:]
    h = re.sub(r'CUT=[\d.]+', f'CUT={cut:.2f}', h)
    open(f'../whiteboard/{vid}.html', 'w', encoding='utf-8').write(h)
    json.dump(T, open(f'/tmp/{vid}-T.json', 'w'))
    print(vid, 'cut=%.2f dur=%.2f' % (cut, T['dur']), 'تحذيرات:', warn)

if __name__ == '__main__':
    for v in sys.argv[1:]: build(v)
