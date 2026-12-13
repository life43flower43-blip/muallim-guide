# -*- coding: utf-8 -*-
"""conv.py N — تحويل القالب الأبيض vN.html إلى القالب الأخضر zN.html
يولّد ../whiteboard/zN.html بالألوان والخلفية والتحجيم الجديد، وينسخ التوقيتات إلى /tmp/zN-T.json
الاستخدام: python3 conv.py 14
"""
import json, re, sys, os

N = sys.argv[1].lstrip("z")
SRC = os.path.join(os.path.dirname(__file__), "..", "whiteboard", f"v{N}.html")
DST = os.path.join(os.path.dirname(__file__), "..", "whiteboard", f"z{N}.html")
h = open(SRC, encoding="utf-8").read()
orig = h

GREEN_BG = ("radial-gradient(circle,#ffffff14 2px,transparent 2.5px) 0 0/36px 36px,"
            "radial-gradient(circle at 50% 30%,#3f8a72 0,#1f6650 45%,#154736 100%)")

# ---------- ١ CSS: الخلفية والإطار والألوان ----------
h = h.replace(
    "html,body{width:720px;height:1280px;overflow:hidden;background:#d9dde0;font-family:T,sans-serif}",
    "html,body{width:720px;height:1280px;overflow:hidden;background:#154736;font-family:T,sans-serif}")
h = h.replace(
    ".frame{position:absolute;inset:20px;border-radius:16px;border:14px solid #b9c0c6;background:#fbfbf8;"
    "box-shadow:inset 0 0 40px #0001,0 8px 30px #0003;overflow:hidden}",
    f".frame{{position:absolute;inset:0;border-radius:0;border:none;background:{GREEN_BG};box-shadow:none;overflow:hidden}}")
h = h.replace("stroke:#1f2a30;stroke-width:4.5", "stroke:#f3f1e8;stroke-width:4.5")   # خطوط الرسم
h = h.replace(".b{stroke:#168477}.r{stroke:#d9534f}", ".b{stroke:#f4d27a}.r{stroke:#ff6b6b}")  # ذهبي/أحمر
h = h.replace("color:#1f2a30;font-weight:800;clip-path", "color:#f3f1e8;font-weight:800;clip-path")  # النص
h = h.replace(
    ".box{position:absolute;right:50px;width:580px;height:78px;border:3.5px solid #1f2a30;border-radius:18px;"
    "opacity:0;background:#fbfbf8}",
    ".box{position:absolute;right:50px;width:580px;height:78px;border:3.5px solid #f3f1e8;border-radius:18px;"
    "opacity:0;background:#256d58}")
h = h.replace(
    ".L{position:absolute;inset:0;opacity:0;background:#fbfbf8;box-shadow:0 0 0 400px #fbfbf8}",
    f".L{{position:absolute;inset:0;opacity:0;background:{GREEN_BG};box-shadow:0 0 0 400px #154736}}")

# ---------- ٢ المشهد: الثلث الأعلى بتحجيم 1.1 ----------
h = h.replace("transform:scale(.86) translate(0,-165px)", "transform:scale(1.1) translate(0,-190px)")

# ---------- ٣ النصوص الملونة داخل الصفحة ----------
h = h.replace("color:#168477", "color:#f4d27a")   # السؤال والعناوين بالذهبي (q3/e0/e2/r3/cm1/تربوي)
h = h.replace("color:#d9534f", "color:#ff6b6b")   # ملاحظات الخطأ بالأحمر
h = h.replace('color:#1f2a30;margin-top:8px', 'color:#f3f1e8;margin-top:8px')  # سؤال جديد كل يوم
h = h.replace('background:#d9534f;color:#fff', 'background:#ff6b6b;color:#fff')  # زر تابعنا أحمر

# ---------- ٤ الفقاعة والمؤقت: تفاصيل ثانوية بالفيروزي ----------
h = h.replace('<path class="s b" id="bub"', '<path class="s o" id="bub"')
h = h.replace('<path class="s b" id="timer"', '<path class="s o" id="timer"')

# ---------- ٥ فقاعة المشاركة: «شاركنا إجابتك» كتابةً فقط ----------
h = h.replace('>اكتب إجابتك</div>', '>شاركنا إجابتك</div>')

# ---------- ٦ بلا حركة كاميرا: حذف ميل المشهد واهتزاز علامة الصح ----------
h = re.sub(r"at\([\d.]+,\(\)\=>\$\('scene'\)\.animate\(\[\{rotate:[^\n]*\n?", "", h)
h = h.replace(" kid('kH',CUT+0.1); shake(CUT+0.1);", " kid('kH',CUT+0.1);")

# ---------- ٧ تمييز صندوق الإجابة الصحيحة بالذهبي ----------
h = h.replace(".style.borderColor='#168477'", ".style.borderColor='#f4d27a'")
h = h.replace(".style.background='#16847718'", ".style.background='#f4d27a22'")

# ---------- ٨ تعليق القالب ----------
h = h.replace("<!doctype html>", "<!doctype html><!-- z" + N + " القالب الأخضر: ألوان المشروع الجديدة، المشهد بالثلث الأعلى بتحجيم 1.1، بلا حركة كاميرا -->", 1)

if h == orig:
    sys.exit("conv: لم يُطبَّق أي تغيير — تحقق من القالب المصدر")
open(DST, "w", encoding="utf-8").write(h)

# التوقيتات نفسها لكن باسم zN ليقرأها render.sh
src_T = f"/tmp/v{N}-T.json"
dst_T = f"/tmp/z{N}-T.json"
if os.path.exists(src_T):
    json.dump(json.load(open(src_T)), open(dst_T, "w"))
print(f"z{N}.html جاهز" + (" + /tmp/z%d-T.json" % int(N) if os.path.exists(src_T) else " (التوقيتات غير موجودة!)"))
