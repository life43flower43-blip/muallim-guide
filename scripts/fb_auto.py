# نشر تلقائي على صفحة فيسبوك: فيديو من الطابور أو مقال، والمؤشرات في فرع fb-state
import json, os, re, subprocess, sys, urllib.parse, urllib.request, urllib.error, datetime, pathlib

MODE = sys.argv[1]  # video | article
DRY = os.environ.get("DRY") == "true"
SITE = "https://tarbawye.com"
PID, TOK = open("/tmp/page.txt").read().split("\n")[:2]
REPO = os.environ["REPO"]; GH = os.environ["GH_TOKEN"]
ST = pathlib.Path("/tmp/st")

def sh(*a, **k):
    return subprocess.run(a, capture_output=True, text=True, **k)

def load_state():
    if ST.exists(): subprocess.run(["rm", "-rf", str(ST)])
    r = sh("git", "clone", "-q", "--depth", "1", "-b", "fb-state", f"https://x-access-token:{GH}@github.com/{REPO}.git", str(ST))
    if r.returncode != 0:
        ST.mkdir(parents=True)
        sh("git", "init", "-q", "-b", "fb-state", cwd=ST)
        sh("git", "remote", "add", "origin", f"https://x-access-token:{GH}@github.com/{REPO}.git", cwd=ST)
        (ST / "state.json").write_text(json.dumps({"video": 0, "article": 0}))
    return json.loads((ST / "state.json").read_text())

def save_state(s):
    (ST / "state.json").write_text(json.dumps(s))
    sh("git", "config", "user.name", "github-actions", cwd=ST); sh("git", "config", "user.email", "actions@users.noreply.github.com", cwd=ST)
    sh("git", "add", "state.json", cwd=ST); sh("git", "commit", "-q", "-m", "تحديث مؤشر النشر", cwd=ST)
    r = sh("git", "push", "-q", "origin", "fb-state", cwd=ST)
    if r.returncode != 0:
        sh("git", "push", "-q", "-f", "origin", "fb-state", cwd=ST)

def post_feed(message, link):
    data = urllib.parse.urlencode({"access_token": TOK, "message": message, "link": link}).encode()
    try:
        return json.load(urllib.request.urlopen(f"https://graph.facebook.com/v21.0/{PID}/feed", data, timeout=120))
    except urllib.error.HTTPError as e:
        print("فشل:", json.loads(e.read().decode() or "{}").get("error", {}).get("message")); sys.exit(1)

def post_video(path, message):
    r = sh("curl", "-s", "-X", "POST", f"https://graph-video.facebook.com/v21.0/{PID}/videos",
           "--form-string", f"access_token={TOK}", "--form-string", f"description={message}", "-F", f"source=@{path}")
    d = json.loads(r.stdout or "{}")
    if "id" not in d:
        print("فشل:", d.get("error", {}).get("message")); sys.exit(1)
    return d

state = load_state()
if MODE == "photo":
    ph = json.load(open("fb/photos.json")) if os.path.exists("fb/photos.json") else []; i = state.get("photo", 0)
    if i >= len(ph): print("لا صور جاهزة بعد"); sys.exit(0)
    x = ph[i]; print("صورة", x["file"])
    if not DRY:
        r = sh("curl", "-s", "-X", "POST", f"https://graph.facebook.com/v21.0/{PID}/photos", "--form-string", f"access_token={TOK}", "--form-string", f"caption={x['message']}", "-F", f"source=@{x['file']}")
        d = json.loads(r.stdout or "{}")
        if "id" not in d: print("فشل:", d.get("error", {}).get("message")); sys.exit(1)
        print("تم النشر:", d["id"]); state["photo"] = i + 1; save_state(state)
elif MODE == "video":
    q = json.load(open("fb/queue.json")); i = state["video"]
    if i >= len(q): print("انتهى الطابور"); sys.exit(0)
    x = q[i]; head = x["title"].split(" | ")[0]
    msg = f"{head}\n\nشاركنا إجابتك في التعليقات، ثم شاهد الحل مع شرح كل خيار.\nتدرّب على أسئلة الرخصة المهنية مجانًا: {SITE}\n\n{x['tags']} #اختبار_الرخصة_المهنية #رخصة_المعلم #معلمين #تربوي"
    path = f"media/whiteboard/v{x['id']}-final.mp4"
    sh("git", "fetch", "-q", "origin", "media-voice"); sh("git", "checkout", "FETCH_HEAD", "--", path)
    print("فيديو", x["id"], "حجم", os.path.getsize(path))
    if not DRY:
        print("تم النشر:", post_video(path, msg)["id"]); state["video"] = i + 1; save_state(state)
else:
    today = datetime.date.today().isoformat(); arts = []
    for p in sorted(pathlib.Path("content/articles").glob("*.md")):
        t = p.read_text(encoding="utf-8")
        m = re.match(r"---\n(.*?)\n---", t, re.S)
        if not m: continue
        f = dict(re.findall(r"^(\w+):\s*(.*)$", m.group(1), re.M))
        if f.get("date", "9999") > today or "title" not in f: continue
        arts.append((f["date"], p.stem, f["title"], f.get("description", "")))
    arts.sort(); i = state["article"]
    if i >= len(arts): print("لا مقالات جديدة"); sys.exit(0)
    skip = set(open("fb/skip-articles.txt").read().split()) if os.path.exists("fb/skip-articles.txt") else set()
    while i < len(arts) and arts[i][1] in skip: i += 1
    if i >= len(arts): print("لا مقالات جديدة"); sys.exit(0)
    d, slug, title, desc = arts[i]
    msg = f"{title}\n\n{desc[:220]}\n\nاقرأ المقال كاملًا: {SITE}/articles/{slug}\n\n#تربوي #معلمين #التعليم #الرخصة_المهنية"
    print("مقال", slug)
    if not DRY:
        cover = f"public/covers/{slug}.jpg"
        if os.path.exists(cover):
            r = sh("curl", "-s", "-X", "POST", f"https://graph.facebook.com/v21.0/{PID}/photos", "--form-string", f"access_token={TOK}", "--form-string", f"caption={msg}", "-F", f"source=@{cover}")
            d = json.loads(r.stdout or "{}")
            if "id" not in d: print("فشل:", d.get("error", {}).get("message")); sys.exit(1)
            print("تم النشر:", d["id"])
        else:
            print("تم النشر:", post_feed(msg, f"{SITE}/articles/{slug}")["id"])
        state["article"] = i + 1; save_state(state)
