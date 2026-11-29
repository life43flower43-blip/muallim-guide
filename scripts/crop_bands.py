#!/usr/bin/env python3
"""قص أشرطة من صورة الملخص وتكبيرها 2x لفحص دقة الرسم"""
from PIL import Image
import sys

src = sys.argv[1] if len(sys.argv) > 1 else "school-refusal.png"
im = Image.open(src)
W, H = im.size
# شريط العناصر 1-3 (يحتوي شيئًا، جهيز، التغافل) وشريط العنصر 5 (مضمونة، مسموح، مثقل)
im.crop((0, 360, W, 800)).resize((W * 2, 880), Image.LANCZOS).save("/tmp/render/band-top.png")
im.crop((0, 820, W, 1200)).resize((W * 2, 760), Image.LANCZOS).save("/tmp/render/band-mid.png")
print("crops saved")
