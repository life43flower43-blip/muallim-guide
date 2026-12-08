# فيديوهات تربوي (للموقع ويوتيوب)

## الصوت: Gemini
- الصوت `Kore` من Gemini TTS، بالأسلوب نفسه لفيديو التعريف الأول (`media/promo/voice.wav` مرجعه).
- التوليد: `.github/workflows/voice.yml` و`media/voice/tts.py` (مفتاح `GEMINI_API_KEY` في GitHub Secrets).
- النص في `media/voice/lines-*.json` مع التشكيل للكلمات الصعبة (فيغوتسكي، بياجيه، يُنجزه...)، ويُرسل دفعة واحدة بفاصل " ... ".
- توقيت الكلمات: `.github/workflows/align.yml` و`media/voice/align.py` (faster-whisper في GitHub Actions).
- بعد التوليد: تسريع 1.1 (atempo)، ووقفة تفكير ثانيتين قبل الحل.

## قالب السبورة البيضاء (سؤال محلول)
- `media/whiteboard/q1-negative-reinforcement.html` و`q2-zpd.html`: رسم وسؤال وخيارات ثم الحل، 720×1280.
- التسجيل: `node media/whiteboard/rec.js q2-zpd.html` ثم تكبير إلى 1080×1920 ودمج الصوت والمؤثرات (`sfx/`) بـ ffmpeg.
- النسخ النهائية: `q1-final.mp4` و`q2-final.mp4`، ومنشورة في الموقع `public/videos/` ومسجلة في `src/lib/article-videos.ts`.

## قواعد صاحبة المشروع
- الصوت نفسه (Kore) وأسرع قليلًا، بلا أصوات خلفية مزعجة.
- بلا تكبير وتصغير للكاميرا (يقصّ النص).
- شخصيات مختلفة في كل فيديو، والسبورة بيضاء، والنطق مُراجَع بالتشكيل.
- الفيديو للموقع (في مقاله) لا للتطبيق.

## فيديو التعريف بالموقع
- `media/promo/promo.html` و`rec.js`، والنهائي `promo-final.mp4`.
