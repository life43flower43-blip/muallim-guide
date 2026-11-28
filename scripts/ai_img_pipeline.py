#!/usr/bin/env python3
# خط إنتاج الصور التعبيرية: توليد -> تحويل 1200x675 JPG -> فحص بصري -> سجل قابل للاستئناف
import json, os, subprocess, sys
from PIL import Image

SITE = "/home/z/my-project"
RAW = "/home/z/my-project/scripts/ai-img-raw"
STATE = "/home/z/my-project/scripts/ai_img_state.json"
SPEC = "/home/z/my-project/scripts/ai_article_images_spec.json"

os.makedirs(RAW, exist_ok=True)
arts = json.load(open(SPEC, encoding="utf-8"))["articles"]
state = json.load(open(STATE, encoding="utf-8")) if os.path.exists(STATE) else {}

def save_state():
    json.dump(state, open(STATE, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def vision_check(jpg_path, slug):
    out_json = os.path.join(RAW, f"{slug}-vision.json")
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
    text_flags = ["text is visible", "there is text", "يوجد نص", "يوجد حروف", "حروف ظاهرة", "text can be", "visible text", "letters are visible", "has numbers"]
    deform_flags = ["distorted", "deformed", "malformed", "extra fingers", "مشوه", "تشوهات في", "يوجد تشوه"]
    clean_text = any(k in low for k in ["no text", "no visible text", "لا يوجد أي نص", "لا توجد أي حروف", "no letters", "no numbers"]) or not any(k in low for k in text_flags)
    clean_body = any(k in low for k in ["no distorted", "no deformed", "لا توجد تشوهات", "سليمة", "well-formed", "look normal", "بدون تشوه"]) or not any(k in low for k in deform_flags)
    return {"ok": clean_text and clean_body, "why": ("text" if not clean_text else "body" if not clean_body else "clean"), "desc": c[:300].replace("\n", " ")}

def process(slug, prompt, force=False):
    jpg = os.path.join(SITE, "public", "article-images", f"{slug}-2.jpg")
    st = state.get(slug, {})
    if st.get("done") and os.path.exists(jpg) and not force:
        return f"SKIP {slug} (done)"
    raw_png = os.path.join(RAW, f"{slug}.png")
    if not os.path.exists(raw_png) or force:
        try:
            subprocess.run(["z-ai", "image", "-p", prompt, "-o", raw_png, "-s", "1344x768"],
                           capture_output=True, text=True, timeout=300)
        except Exception:
            pass
        if not os.path.exists(raw_png):
            state[slug] = {"done": False, "why": "gen-failed"}; save_state()
            return f"FAIL-GEN {slug}"
    try:
        im = Image.open(raw_png).convert("RGB").resize((1200, 675), Image.LANCZOS)
        im.save(jpg, "JPEG", quality=88, optimize=True)
    except Exception as e:
        state[slug] = {"done": False, "why": f"convert-failed {e}"}; save_state()
        return f"FAIL-CONV {slug}"
    v = vision_check(jpg, slug)
    attempt = st.get("attempt", 0) + 1
    if not v["ok"] and attempt <= 2:
        os.remove(raw_png)
        p2 = prompt.replace("absolutely no text", "all papers and screens completely blank, all signs removed, absolutely no text")
        state[slug] = {"done": False, "why": v["why"], "attempt": attempt}; save_state()
        return process(slug, p2, force=True) if attempt == 1 else f"FAIL-CHECK {slug}: {v['why']}"
    state[slug] = {"done": v["ok"], "why": v["why"], "attempt": attempt, "desc": v["desc"]}
    save_state()
    return ("OK " if v["ok"] else "CHECK-FAIL ") + slug + " :: " + v["desc"][:150]

if __name__ == "__main__":
    only = sys.argv[1:] if len(sys.argv) > 1 else None
    for a in arts:
        if only and a["slug"] not in only:
            continue
        print(process(a["slug"], a["prompt"]), flush=True)
