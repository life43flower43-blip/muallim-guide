"""رفع الفيديو التالي من الطابور إلى يوتيوب (علنًا). المؤشر في فرع yt-state.
لا يعمل إلا إذا وُجد الملف go في الفرع yt-state؛ ولا يرفع إلا فيديو مدته بين ٣٠ و٦٠ ثانية."""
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
import time
last = float(show("last") or 0)
if time.time() - last < 2.4 * 3600 and not os.environ.get("FORCE"):
    print("لم تمضِ ٣ ساعات على آخر رفع"); sys.exit(0)
n = int(show("pointer") or "0")
q = json.load(open("yt/queue.json", encoding="utf-8"))
sh("git", "fetch", "-q", "origin", "media-voice")
done = set(json.loads(show("done") or "[]")) | {x["id"] for x in q[:n]}
path = None
for k, x in enumerate(q):
    if x["id"] in done: continue
    cand = f"media/whiteboard/v{x['id']}-final.mp4"
    if sh("git", "checkout", "FETCH_HEAD", "--", cand).returncode == 0:
        path = cand; break
if path is None:
    print("لا فيديو جاهز غير مرفوع الآن"); sys.exit(0)
vid = x["id"]; t = x["title"]; head = t.split(" | ")[0]
d = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path).stdout.strip() or 0)
if not 30 <= d <= 60:
    print("مدة غير صحيحة", d, "لن يُرفع"); sys.exit(1)
desc = (head + "\n\nشاركنا إجابتك في التعليقات، ثم شاهد الحل مع شرح سبب خطأ كل خيار.\n"
        "تدرّب على آلاف الأسئلة مجانًا في تطبيق وموقع تربوي: https://tarbawye.com\n"
        "تابع القناة ليصلك سؤال جديد كل يوم.\n\n" + x["tags"] +
        " #اختبار_الرخصة_المهنية #رخصة_المعلم #معلمين #تربوي #التعليم")
env = dict(os.environ, PRIVACY="public", PUBLISH_AT="")
r = subprocess.run([sys.executable, "scripts/yt_upload.py", path, t, desc], env=env)
if r.returncode != 0:
    sys.exit(r.returncode)
p = state_commit({"done": json.dumps(sorted(done | {vid})), "last": str(time.time())}, f"رُفع v{vid}")
print("رُفع v%s" % vid, p.stderr[-200:])
