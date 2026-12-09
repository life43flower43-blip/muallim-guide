# توقيت كلمات كل ملف صوت لا يملك ملف كلمات (فرع media-voice)
import glob, os, wave
import numpy as np
from faster_whisper import WhisperModel
here = os.path.dirname(__file__)
m = None
for wav in sorted(glob.glob(os.path.join(here, "*.wav"))):
    out = wav[:-4] + "-words.txt"
    if os.path.exists(out) or os.path.basename(wav) in ("voice.wav",) or os.path.basename(wav).startswith(("c_", "ms_", "chalk")):
        continue
    if m is None:
        m = WhisperModel("small", device="cpu", compute_type="int8")
    w = wave.open(wav); sr = w.getframerate()
    x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    n = int(len(x) * 16000 / sr)
    x16 = np.interp(np.arange(n) * sr / 16000, np.arange(len(x)), x).astype(np.float32)
    segs, _ = m.transcribe(x16, language="ar", word_timestamps=True)
    with open(out, "w", encoding="utf-8") as f:
        for s in segs:
            for wd in s.words:
                f.write("%.2f %.2f %s\n" % (wd.start, wd.end, wd.word.strip()))
    print(os.path.basename(wav), "تم")
