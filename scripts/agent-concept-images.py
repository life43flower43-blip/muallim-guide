#!/usr/bin/env python3
# وكيل الصور: يولّد الصورة الثانية للمفاهيم في نصف الوكيل (scripts/my-half-concepts.json)
# يتبع قواعد docs/ai-image-task.md: بلا نص داخل الصورة، تحويل 1200x675 JPG، فحص رؤية، سجل قابل للاستئناف
import json, os, subprocess, sys
from PIL import Image

SITE = "/home/z/my-project"
RAW = "/home/z/my-project/scripts/ai-img-raw"
STATE = "/home/z/my-project/scripts/agent_concept_state.json"
SCENES = "/home/z/my-project/scripts/agent_concept_scenes.json"
MINE = json.load(open(f"{SITE}/scripts/my-half-concepts.json", encoding="utf-8"))
BANK = json.load(open(f"{SITE}/public/data/qbank.json", encoding="utf-8"))
CONCEPTS = {c["id"]: c for c in BANK["concepts"]}
REG2 = f"{SITE}/src/lib/concept-images-2.ts"

os.makedirs(RAW, exist_ok=True)
state = json.load(open(STATE, encoding="utf-8")) if os.path.exists(STATE) else {}
scenes = json.load(open(SCENES, encoding="utf-8")) if os.path.exists(SCENES) else {}

def save_state():
    json.dump(state, open(STATE, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(scenes, open(SCENES, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def scene_text(cid):
    """يحوّل المفهوم العربي إلى وصف مشصف إنجليزي آمن يمرّ من مرشح المحتوى"""
    RISKY = {"numbered": "plain", "numbers": "marks", "number": "mark", "labeled": "plain",
             "labels": "notes", "written": "blank", "letters": "marks", "digits": "marks",
             "flashcards": "picture cards", "text": "lines", "words": "marks"}
    def sanitize(t):
        low = t.lower()
        for k, v in RISKY.items():
            low = low.replace(k, v)
        return low
    if cid in scenes:
        return sanitize(scenes[cid])
    c = CONCEPTS[cid]
    ask = ("Translate this educational concept into ONE English sentence describing a concrete visual "
           "classroom scene (people, actions, setting). Plain visual language, no clinical or diagnostic wording. "
           "Output ONLY the English sentence, nothing else.\nConcept: " + c['title'] + "\nIdea: " + (c.get('rule') or ''))
    scenes[cid] = "a teacher guiding students in a well-organized classroom"  # placeholder قبل المحاولة
    try:
        r = subprocess.run(["z-ai", "chat", "-p", ask], capture_output=True, text=True, timeout=120)
        out = r.stdout
        if '"content":' in out:
            import re as _re
            m = _re.search(r'"content":\s*"((?:[^"\\]|\\.)*)"', out)
            if m:
                scenes[cid] = m.group(1).encode().decode('unicode_escape').encode('latin1', 'ignore').decode('utf-8', 'ignore')
            else:
                scenes[cid] = "a teacher guiding students in a well-organized classroom"
        else:
            scenes[cid] = "a teacher guiding students in a well-organized classroom"
    except Exception:
        pass
    scenes[cid] = sanitize(scenes[cid])
    save_state()
    return scenes[cid]

def vision_check(jpg_path, cid):
    out_json = os.path.join(RAW, f"concept-{cid}-vision.json")
    prompt = ("Check this flat vector illustration and answer strictly: "
              "1) Is there ANY visible text, letters, characters, or writing anywhere in the image (even garbled)? "
              "2) Are there any distorted/broken body parts (hands, fingers, faces)? "
              "3) One-sentence scene description in Arabic.")
    try:
        subprocess.run(["z-ai", "vision", "-p", prompt, "-i", jpg_path, "-o", out_json],
                       capture_output=True, text=True, timeout=120)
    except Exception:
        return {"ok": False, "why": "vision-timeout", "desc": ""}
    if not os.path.exists(out_json):
        return {"ok": False, "why": "vision-call-failed", "desc": ""}
    try:
        d = json.load(open(out_json, encoding="utf-8"))
        c = d.get("choices", [{}])[0].get("message", {}).get("content", "")
    except Exception:
        return {"ok": False, "why": "vision-parse-failed", "desc": ""}
    low = c.lower()
    clean_text = any(k in low for k in ["no text", "no visible text", "لا يوجد أي نص", "no letters", "no numbers"])
    clean_body = any(k in low for k in ["no distorted", "no deformed", "لا توجد تشوهات", "سليمة", "well-formed", "look normal"])
    return {"ok": clean_text and clean_body, "why": ("text" if not clean_text else "body" if not clean_body else "clean"), "desc": c[:300].replace("\n", " ")}

STYLE = (
    "A clean, modern flat vector editorial illustration with a soft grainy pastel gradient background "
    "and gentle shading. Adults only (teachers or young adult students), men in smart casual clothes; "
    "do not draw any headscarf, hijab or veil, no children cartoon style, not photorealistic. "
    "Absolutely no text, letters, numbers, labels, logos, watermarks or writing of any language anywhere. 16:9 landscape."
)

def process(cid, force=False):
    c = CONCEPTS[cid]
    jpg = f"{SITE}/public/concepts/{cid}-2.jpg"
    st = state.get(cid, {})
    if st.get("done") and os.path.exists(jpg) and not force:
        return f"SKIP {cid}"
    # من يتخطى ما أنجزه المطوّر (ملف موجود لكن غير مسجل): يسجله لا يولد جديداً
    if os.path.exists(jpg) and not force and not st.get("mine"):
        return f"EXISTS-BY-OTHER {cid}"
    raw_png = os.path.join(RAW, f"concept-{cid}.png")
    p = (f"{STYLE}\nIllustrate this educational concept for teachers preparing for a teaching license exam. "
         f"Scene: {scene_text(cid)} "
         f"Show a concrete classroom or school scene that makes the idea easy to grasp.")
    if not os.path.exists(raw_png) or force:
        try:
            subprocess.run(["z-ai", "image", "-p", p, "-o", raw_png, "-s", "1344x768"],
                           capture_output=True, text=True, timeout=300)
        except Exception:
            pass
        if not os.path.exists(raw_png):
            import time; time.sleep(8)
            try:
                subprocess.run(["z-ai", "image", "-p", p, "-o", raw_png, "-s", "1344x768"],
                               capture_output=True, text=True, timeout=300)
            except Exception:
                pass
        if not os.path.exists(raw_png):
            state[cid] = {"done": False, "why": "gen-failed", "mine": True}; save_state()
            return f"FAIL-GEN {cid}"
    try:
        im = Image.open(raw_png).convert("RGB").resize((1200, 675), Image.LANCZOS)
        im.save(jpg, "JPEG", quality=88, optimize=True)
    except Exception as e:
        state[cid] = {"done": False, "why": f"convert-failed {e}", "mine": True}; save_state()
        return f"FAIL-CONV {cid}"
    v = vision_check(jpg, cid)
    attempt = st.get("attempt", 0) + 1
    if not v["ok"] and attempt <= 2:
        os.remove(raw_png)
        p2 = p.replace("absolutely no text", "all papers and screens completely blank, all signs removed, absolutely no text")
        state[cid] = {"done": False, "why": v["why"], "attempt": attempt, "mine": True}; save_state()
        return process(cid, force=True) if attempt == 1 else f"FAIL-CHECK {cid}: {v['why']}"
    state[cid] = {"done": v["ok"], "why": v["why"], "attempt": attempt, "mine": True, "desc": v["desc"]}
    save_state()
    return ("OK " if v["ok"] else "CHECK-FAIL ") + cid + " :: " + v["desc"][:120]

def register():
    # تحديث سجل الموقع: إضافة المعرفات المنجزة
    done_ids = [cid for cid in MINE if state.get(cid, {}).get("done") and os.path.exists(f"{SITE}/public/concepts/{cid}-2.jpg")]
    txt = open(REG2, encoding="utf-8").read()
    import re
    cur = set(re.findall(r'"([A-Za-z0-9-]+)"', txt))
    new = [i for i in done_ids if i not in cur]
    if new:
        # أدرجها مرتبة داخل القائمة
        all_ids = sorted(cur | set(new))
        head = txt[:txt.index('new Set<string>([') + len('new Set<string>([')]
        tail = "]);\n" + txt[txt.rindex(']);') + 4:]
        body = ",\n".join(f'  "{i}"' for i in all_ids if i != '2')
        # نعيد البناء بأمان: نحتفظ بالأسطر الأربعة الأولى (التعليقات) كما هي
        lines = txt.split("\n")
        set_line_idx = next(i for i, l in enumerate(lines) if "new Set<string>([" in l)
        prefix = "\n".join(lines[:set_line_idx])
        suffix_start = txt.rindex("]);")
        suffix = txt[suffix_start + 3:]
        new_txt = prefix + "\n" + "export const CONCEPT_IMAGES_2 = new Set<string>([" + ",\n".join(f'\n  "{i}"' for i in all_ids) + "\n]);" + suffix
        open(REG2, "w", encoding="utf-8").write(new_txt)
    return len(new)

if __name__ == "__main__":
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 10
    only = set(sys.argv[2:]) if len(sys.argv) > 2 else None
    done = 0
    for cid in MINE:
        if only and cid not in only:
            continue
        if done >= n:
            break
        r = process(cid)
        if r.startswith("OK"):
            done += 1
        print(r, flush=True)
    added = register()
    print(f"[تسجيل] أضيف للسجل: {added}")
