#!/usr/bin/env python3
"""تحليل توزيع الصور على مقالات الموقع"""
import os, re, json
from pathlib import Path

SITE = Path("/home/z/my-project/site")
ART_DIR = SITE / "content" / "articles"
IMG_DIR = SITE / "public" / "article-images"
COVER_DIR = SITE / "public" / "covers"

# ملفات الصور الموجودة فعليًا
existing_files = {p.name for p in IMG_DIR.iterdir() if p.is_file()}
cover_files = {p.name for p in COVER_DIR.iterdir() if p.is_file()}

img_re = re.compile(r"!\[[^\]]*\]\((/article-images/([^)\s]+))\)")

report = {"one_image": [], "two_plus": [], "zero": [], "missing_files": []}
dist = {}

for md in sorted(ART_DIR.glob("*.md")):
    slug = md.stem
    text = md.read_text(encoding="utf-8")
    refs = img_re.findall(text)
    # الصور الموجودة فعليًا
    existing = [f for f in refs if f[1] in existing_files]
    missing = [f for f in refs if f[1] not in existing_files]
    for m in missing:
        report["missing_files"].append((slug, m[1]))
    n = len(existing)
    dist[n] = dist.get(n, 0) + 1
    if n == 0:
        has_cover = f"{slug}.jpg" in cover_files
        report["zero"].append((slug, "غلاف" if has_cover else "لا شيء"))
    elif n == 1:
        report["one_image"].append(slug)
    else:
        report["two_plus"].append((slug, n))

print("توزيع عدد الصور داخل نص المقال (موجودة فعليًا):")
for k in sorted(dist):
    print(f"  {k} صورة: {dist[k]} مقال")
print(f"\nمقالات بصورة واحدة فقط (تحتاج صورة ثانية): {len(report['one_image'])}")
print(f"مقالات بصورتين أو أكثر: {len(report['two_plus'])}")
print(f"مقالات بلا صور في النص: {len(report['zero'])}")
print(f"مراجع لملفات غير موجودة: {len(report['missing_files'])}")
print("\nمقالات بصورة واحدة (أول 20):")
print(", ".join(report["one_image"][:20]))
print("\nمراجع مفقودة (أول 10):")
for s, f in report["missing_files"][:10]:
    print(f"  {s}: {f}")
Path("/home/z/my-project/scripts/img_analysis.json").write_text(json.dumps(report, ensure_ascii=False, indent=1))
