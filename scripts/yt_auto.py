"""ينشر فيديو واحدًا علنيًا كل يوم على يوتيوب (نحو ٦:٣٠ مساءً بتوقيت السعودية): المسودات أولًا، ثم التالي من الطابور.
كلاودفلير يشغّله أربع مرات مساءً: الأولى تنشر، والبقية محاولات احتياطية لا تفعل شيئًا إن نُشر فيديو اليوم.
التشغيل اليدوي (force=1) يرفع التالي مسودة خاصة. يتخطى المكرر، ولا يعمل إلا إذا وُجد الملف go في الفرع yt-state."""
import json, os, subprocess, sys

def sh(*a, **k):
    return subprocess.run(a, capture_output=True, text=True, **k)

def state_commit(files, msg):
    """يكتب ملفات في فرع yt-state (ينشئه إن لم يوجد)."""
    sh("git", "config", "user.name", "github-actions")
    sh("git", "config", "user.email", "github-actions@users.noreply.github.com")
    have = sh("git", "fetch", "-q", "origin", "yt-state").returncode == 0
    sh("rm", "-rf", "/tmp/ys"); sh("git", "worktree", "prune")
    if have:
        sh("git", "worktree", "add", "-f", "--detach", "/tmp/ys", "origin/yt-state")
    else:
        sh("git", "worktree", "add", "-f", "--detach", "/tmp/ys", "HEAD")
        sh("git", "-C", "/tmp/ys", "checkout", "-q", "--orphan", "yt-state")
        sh("git", "-C", "/tmp/ys", "rm", "-rfq", ".")
    if not have and "pointer" not in files:
        files = {**files, "pointer": "12"}
    for k, v in files.items():
        if v is None:
            sh("rm", "-f", "/tmp/ys/" + k)
        else:
            open("/tmp/ys/" + k, "w").write(v)
    sh("git", "-C", "/tmp/ys", "add", "-A")
    sh("git", "-C", "/tmp/ys", "commit", "-q", "-m", msg)
    return sh("git", "-C", "/tmp/ys", "push", "origin", "HEAD:yt-state")

act = os.environ.get("ACTION", "")
if act:
    if act == "enable": print(state_commit({"go": "1"}, "تفعيل").stderr[-200:])
    elif act == "disable": print(state_commit({"go": None}, "إيقاف").stderr[-200:])
    elif act == "backfill":
        r = sh(sys.executable, "scripts/yt_ids_backfill.py")
        if r.returncode != 0: print(r.stderr[-300:]); sys.exit(1)
        old = {}
        sh("git", "fetch", "-q", "origin", "yt-state")
        h = sh("git", "show", "origin/yt-state:ids")
        if h.returncode == 0 and h.stdout.strip(): old = json.loads(h.stdout)
        old.update(json.loads(r.stdout.strip().splitlines()[-1]))
        print(state_commit({"ids": json.dumps(old, ensure_ascii=False)}, "معرّفات يوتيوب").stderr[-200:], len(old))
    elif act == "publish_now": sys.exit(subprocess.run([sys.executable, "scripts/yt_publish_now.py"]).returncode)
    elif act.startswith("delete="): sys.exit(subprocess.run([sys.executable, "scripts/yt_delete.py", act.split("=")[1]]).returncode)
    elif act.startswith("pointer="): print(state_commit({"pointer": act.split("=")[1]}, "مؤشر").stderr[-200:])
    sys.exit(0)
if sh("git", "fetch", "-q", "origin", "yt-state").returncode != 0:
    state_commit({"pointer": "12"}, "بذرة"); print("أُنشئ yt-state؛ فعّل الرفع بتشغيل الإجراء enable"); sys.exit(0)
def show(name):
    r = sh("git", "show", f"origin/yt-state:{name}")
    return r.stdout.strip() if r.returncode == 0 else None
if show("go") is None:
    print("الرفع التلقائي غير مفعّل"); sys.exit(0)
import re, time, datetime as dt

# محاور قوائم التشغيل: أول محور تطابق كلمة من وسومه
AXES = [
    ("الدافعية", ["الدافعية", "العجز_المتعلم", "الكفاءة_الذاتية", "عقلية_النمو", "الثناء", "هرم_الحاجات", "هرم_ماسلو", "ماسلو", "الانتماء", "التقدير", "تحقيق_الذات", "التحفيز"]),
    ("التقويم", ["التقويم", "القياس", "الاختبارات", "الصدق", "الثبات", "الموضوعية", "جدول_المواصفات", "المموهات", "تحليل_الأسئلة", "الإحصاء_التربوي", "التغذية_الراجعة", "محكي_المرجع", "المنوال", "الوسيط", "القياس_والتقويم"]),
    ("إدارة الصف", ["إدارة_الصف", "الإدارة_الوقائية", "الأسلوب_الديمقراطي", "سلوك_الطلاب", "المرشد_الطلابي", "ولي_الأمر", "التواصل", "التواصل_التربوي", "الاستماع_الفعال", "أخلاقيات_المهنة", "القدوة_الحسنة", "الأساليب_التربوية", "التربية_الخاصة", "صعوبات_التعلم", "فرط_الحركة"]),
    ("استراتيجيات التدريس", ["استراتيجيات_التدريس", "طرق_التدريس", "أدوات_التدريس", "التخطيط", "الأهداف_السلوكية", "أهداف_التعلم", "إدارة_الدرس", "التهيئة", "الغلق", "التفكير", "مهارات_التفكير", "تنظيم_المحتوى", "المنهج", "النمذجة", "السقالات_التعليمية", "التطوير_المهني", "التعلم_عن_بعد", "الخريطة_المفاهيمية"]),
]
DEFAULT_AXIS = "نظريات التعلم"

def axis_of(tags):
    ts = {t.strip("#") for t in tags.split()}
    for name, keys in AXES:
        if ts & set(keys): return name
    return DEFAULT_AXIS

def norm_words(t):
    t = re.sub(r"[\u064B-\u0652ـ]", "", t.split(" | ")[0])
    return {w for w in re.findall(r"[\u0621-\u064A]{3,}", t)}

def is_dup(a, others, thr=0.6):
    A = norm_words(a)
    for b in others:
        B = norm_words(b)
        if A and B and len(A & B) / len(A | B) >= thr: return True
    return False

def make_title(tags):
    pre = "سؤال الرخصة المهنية التربوي العام | "
    topics = [t.strip("#").replace("_", " ") for t in tags.split() if t.strip("#") not in ("الرخصة_المهنية",)]
    while topics:
        cand = pre + " – ".join(topics)
        if len(cand) < 90: return cand
        topics.pop()
    return pre.rstrip(" |")

def unique_title(question, taken):
    """العنوان هو نص السؤال نفسه كما في الطابور، مقصوصًا عند كلمة كاملة إن زاد على ١٠٠ حرف."""
    t = question.strip()
    if len(t) > 100:
        t = t[:100].rsplit(" ", 1)[0]
    return t

def semantic_dup(x, others):
    """مكرر في المعنى: وسوم متطابقة وأسئلة متقاربة، أو سؤال متطابق تقريبًا."""
    A = norm_words(x["title"])
    for o in others:
        B = norm_words(o["title"])
        if not A or not B: continue
        j = len(A & B) / len(A | B)
        if j >= 0.6 or (o["tags"] == x["tags"] and j >= 0.35): return True
    return False

def make_hashtags(tags):
    ts = [t for t in tags.split() if t.startswith("#")][:3]
    for extra in ("#تربوي",):
        if len(ts) < 5 and extra not in ts: ts.append(extra)
    return " ".join(ts)

now = dt.datetime.now(dt.timezone.utc)
used = set(json.loads(show("slots") or "[]"))
force = bool(os.environ.get("FORCE"))
today = now.strftime("%Y-%m-%d")
slot = now; slot_key = today + "@daily"
if not force:
    if slot_key in used:
        print("نُشر فيديو اليوم من قبل"); sys.exit(0)
    # المسودات أولًا: تُنشر واحدة وينتهي عمل اليوم، وما نشرته صاحبة القناة أو حذفته يُتخطى
    ids0 = json.loads(show("ids") or "{}")
    drafts = sorted((k for k, v in ids0.items() if v.get("draft")), key=int)
    if drafts:
        r = sh(sys.executable, "scripts/yt_publish_one.py", *[ids0[k]["yt"] for k in drafts])
        print(r.stdout, end="")
        if r.returncode != 0:
            # إذن يوتيوب الحالي للرفع فقط (بلا تعديل الحالة): تبقى المسودات لصاحبة القناة، ويُرفع التالي علنيًا
            print("تعذر نشر المسودات آليًا، ننتقل إلى الفيديو التالي:", " ".join(r.stderr.split())[:160])
            res = {"published": None, "seen": {}}
        else:
            res = json.loads(r.stdout.strip().splitlines()[-1])
        for k in drafts:
            st = res["seen"].get(ids0[k]["yt"])
            if st == "missing": del ids0[k]
            elif st in ("public", "published"):
                ids0[k].pop("draft")
                if st == "published": ids0[k]["date"] = today
        files = {"ids": json.dumps(ids0, ensure_ascii=False)}
        if res["published"]: files["slots"] = json.dumps(sorted(used | {slot_key})[-60:])
        p = state_commit(files, "نُشرت مسودة" if res["published"] else "تحديث المسودات") if res["seen"] else None
        if p and p.returncode != 0:
            print("تعذر حفظ الحالة", p.stderr[-200:], file=sys.stderr); sys.exit(1)
        if res["published"]: sys.exit(0)
        sh("git", "fetch", "-q", "origin", "+yt-state:refs/remotes/origin/yt-state")

n = int(show("pointer") or "0")
q = json.load(open("yt/queue.json", encoding="utf-8"))
sh("git", "fetch", "-q", "origin", "media-voice")
done = set(json.loads(show("done") or "[]")) | {x["id"] for x in q[:n]}
uploaded = [x for x in q if x["id"] in done]
taken = set()
path = None; skipped = []
for k, x in enumerate(q):
    if x["id"] in done: continue
    if semantic_dup(x, uploaded):
        skipped.append(x["id"]); uploaded.append(x); done.add(x["id"])  # مكرر في العنوان أو المعنى: لا يُرفع
        continue
    cand = f"media/whiteboard/v{x['id']}-final.mp4"
    if sh("git", "checkout", "FETCH_HEAD", "--", cand).returncode == 0:
        path = cand; break
if skipped: print("تخطّيت مكررًا:", skipped)
if path is None:
    if skipped: state_commit({"done": json.dumps(sorted(done))}, "تخطي مكرر")
    print("لا فيديو جاهز غير مرفوع الآن"); sys.exit(0)
vid = x["id"]; q_head = x["title"].split(" | ")[0]
t = unique_title(q_head, taken)
d = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path).stdout.strip() or 0)
if not 30 <= d <= 60:
    print("مدة غير صحيحة", d, "لن يُرفع"); sys.exit(1)
desc = (q_head + "\n\nشاركنا إجابتك في التعليقات، ثم شاهد الحل مع شرح سبب خطأ كل خيار.\n"
        "تدرّب على آلاف الأسئلة مجانًا في موقع وتطبيق تربوي: https://tarbawye.com\n"
        "تابع القناة ليصلك سؤال جديد كل يوم.\n\n" + make_hashtags(x["tags"]))
# الصورة المصغرة: إطار قبل ظهور الإجابة بثانية على الأقل (السؤال والخيارات فقط)
thumb = ""
w = sh("git", "show", f"FETCH_HEAD:media/voice/v{vid}-words.txt")
if w.returncode == 0:
    ta = next((float(l.split()[0]) for l in w.stdout.splitlines() if l.split()[2:3] == ["الإجابة"]), None)
    if ta:
        ts = max(2.0, ta / 1.1 + 2 - 1.2)
        thumb = f"/tmp/thumb{vid}.jpg"
        if sh("ffmpeg", "-loglevel", "error", "-y", "-ss", f"{ts:.2f}", "-i", path, "-frames:v", "1", "-q:v", "3", thumb).returncode != 0: thumb = ""
env = dict(os.environ, PRIVACY="private" if force else "public",
           THUMB=thumb, AXIS=axis_of(x["tags"]), PLAYLISTS=show("playlists") or "{}")
r = subprocess.run([sys.executable, "scripts/yt_upload.py", path, t, desc], env=env, capture_output=True, text=True)
print(r.stdout, end="")
if r.returncode != 0:
    print(r.stderr[-300:], file=sys.stderr)
    sys.exit(r.returncode)
ids = json.loads(show("ids") or "{}")
mm = re.search(r"المعرّف: (\S+)", r.stdout)
if mm:
    ids[str(vid)] = {"yt": mm.group(1), "d": "PT%dS" % round(d), "date": today, **({"draft": 1} if force else {})}
pl = json.loads(show("playlists") or "{}")
for ln in r.stdout.splitlines():
    m2 = re.match(r"قائمة جديدة: (.+) = (\S+)", ln)
    if m2: pl[m2.group(1)] = m2.group(2)
if not force: used.add(slot_key)
p = state_commit({"done": json.dumps(sorted(done | {vid})), "slots": json.dumps(sorted(used)[-60:]),
                  "ids": json.dumps(ids, ensure_ascii=False), "playlists": json.dumps(pl, ensure_ascii=False)}, f"رُفع v{vid}")
print("رُفع v%s" % vid, p.stderr[-200:])
if p.returncode != 0: sys.exit(1)
