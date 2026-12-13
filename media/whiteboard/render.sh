#!/bin/bash
# render.sh zN — التسجيل والمزج (نسخة مكيَّفة للبيئة: مسارات المستودع فقط، والمنطق كما في دليل القالب)
cd /home/z/my-project/media-voice/media/whiteboard
S=/home/z/my-project/media-voice/media/whiteboard
for v in "$@"; do
  rm -rf out; node rec.js $v.html >/dev/null 2>&1
  W=$(ls out/*.webm | head -1)
  # الصوت باسم vN إن لم يوجد zN.wav
  VOICE=$v; [ -f ../voice/$VOICE.wav ] || VOICE=${v#z}
  TF=/tmp/$v-T.json; [ -f "$TF" ] || TF=/tmp/${v#z}-T.json
  CUT=$(python3 -c "import json;print(json.load(open('$TF'))['cut'])")
  CM=$(python3 -c "import json;print(json.load(open('$TF'))['cm'])")
  GAP=$(python3 -c "print(($CUT-$CM)/1.1+2)")
  # الصوت: الكلام حتى بداية جملة المشاركة، ثم صمت تملؤه دقات الساعة، ثم الحل
  ffmpeg -y -v error -i ../voice/$VOICE.wav -stream_loop -1 -i sfx/tick2.wav -filter_complex "[0:a]atrim=0:$CM,asetpts=PTS-STARTPTS,atempo=1.1[a];[0:a]atrim=$CUT,asetpts=PTS-STARTPTS,atempo=1.1[b];[1:a]atrim=0:$GAP,asetpts=PTS-STARTPTS,volume=2.2[s];anullsrc=r=48000:cl=mono,atrim=0:0.3[p];[a]aresample=48000[a2];[b]aresample=48000[b2];[s]aresample=48000[s2];[p][a2][s2][b2]concat=n=4:v=0:a=1,volume=1.8[o]" -map "[o]" /tmp/${v}a.wav
  DE=$(python3 -c "print(int((0.3+$CM/1.1+$GAP-0.1)*1000))")
  ffmpeg -y -v error -i /tmp/${v}a.wav -i sfx/ding.wav -filter_complex "[1:a]aresample=48000,adelay=${DE}|${DE},volume=0.7[d];[0:a][d]amix=inputs=2:duration=first:normalize=0[m]" -map "[m]" /tmp/${v}b.wav && mv /tmp/${v}b.wav /tmp/${v}a.wav
  ffmpeg -y -v error -i "$W" -i /tmp/${v}a.wav -ss 0.4 -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -shortest -movflags +faststart $v-final.mp4
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $v-final.mp4)
  python3 - <<PY
import subprocess,json
from PIL import Image
T=json.load(open('$TF')); D=float("$DUR"); cut=T['cut']
V=lambda t:0.3+t/1.1+(2 if t>=cut else 0)
ts=[V(T['q'])+0.5,V(T['opts'][3])+0.6,V(T['cm'])+1.8,V(cut)+0.9,V(T['why'])+2.5,V(T['wrong'][0])+2.5,V(T['wrong'][2])+2.5,V(T['rem'])+2.2,D-3]
s=Image.new('RGB',(270*9,480),'white')
for i,t in enumerate(ts):
    subprocess.run(['ffmpeg','-y','-v','error','-ss','%.2f'%min(t,D-0.5),'-i','$v-final.mp4','-frames:v','1','-vf','scale=270:480','/tmp/f.png'])
    s.paste(Image.open('/tmp/f.png'),(i*270,0))
s.save('$S/sheet_$v.png')
PY
  echo "$v $DUR"
done
