# -*- coding: utf-8 -*-
# مشاهد المجموعة الرابعة عشرة: مئة رسم متجهي (م Succ مرجع scenes12.py)
# كل دالة تعيد قائمة أزواج (فئة، مسار SVG) في مساحة 680×1240 والمنطقة 250-700 عموديًا
from scenes import circ, kid, star, note
from scenes10 import _sq, _tick, _bulb, _heart, _person
from scenes11 import _arrow

def _hourglass(x, y, k=1.0):
    return f"M{x-16*k:.0f} {y-22*k:.0f} h{32*k:.0f} l{-16*k:.0f} {22*k:.0f} l{16*k:.0f} {22*k:.0f} h{-32*k:.0f} l{16*k:.0f} {-22*k:.0f} z"

def _clockface(cx, cy, r=40):
    return circ(cx, cy, r) + f" M{cx} {cy} v-{r-10} M{cx} {cy} l{r-16} {r//2}"

def criticalwin():
    P=[("s",_sq(300,290,220,180)),("s","M300 380 h220"),("s b",_clockface(410,340,36))]
    P+=kid(180,480,"o")
    P+=[("s","M420 470 v110 M420 580 h130"),("s b","M540 540 l26 40 h-52 z"),("s b",_hourglass(560,300,0.7))]
    return P
def longitud():
    P=[("s","M80 640 H620")]
    for i,x in enumerate((140,340,540)):
        P+=kid(x,520,"h",26)
        P+=[("s",_clockface(x,330,26))]
        if i<2: P+=[("s b",_arrow(x+60,560,x+160,560))]
    P+=[("s b",_hourglass(410,300,0.9))]
    return P
def crosssect():
    P=[]
    for x,r in ((150,18),(340,26),(520,34)):
        P+=kid(x,470,"n",r)[:1]
        P+=[("s",circ(x,470+r+40,14)),("s",f"M{x-30} {470+r+60} q30 -20 60 0")]
    P+=[("s b",_sq(240,300,200,90)),("s","M260 345 h120"),("s b",_arrow(450,345,560,345))]
    P+=[("s","M80 640 H620")]
    return P
def mixedmethod():
    P=[("s","M80 640 H620")]
    P+=kid(140,500,"h",24)
    P+=[("s b",_arrow(190,600,300,600)),("s b",_arrow(300,600,410,600))]
    P+=kid(480,500,"h",24)
    P+=[("s b",_sq(300,290,240,110)),("s","M330 345 h90 M440 345 h70")]
    P+=[("s",_clockface(570,340,28))]
    return P
def centerout():
    P=kid(340,420,"n")
    P+=[("s b",circ(340,470,20)),("s b",_arrow(340,470,150,520)),("s b",_arrow(340,470,530,520)),
        ("s b",_arrow(340,470,180,620)),("s b",_arrow(340,470,500,620)),
        ("s",_sq(130,610,40,20)),("s",circ(510,610,12))]
    return P
def maturate():
    P=kid(170,460,"s")
    P+=[("s b","M330 660 h60 v-60 h60 v-60 h60 v-60 h60 v-60 M330 660 H570"),("s",star(510,480,0.7)),
        ("s","M280 520 L330 600"),("s b",_heart(420,320,0.7))]
    return P
def attach():
    P=kid(200,440,"h")
    P+=[("s b",_person(520,420,1.1)),("s b",_heart(360,340,0.9))]
    P+=[("s","M262 500 q120 -60 240 40"),("s b",circ(400,600,22)),("s","M330 590 l-30 14 M330 610 l-30 -4")]
    return P
def growthdemand():
    P=[("s b","M120 660 v-40 h110 v-40 h110 v-40 h110 v-40 h110"),("s",star(520,440,0.8))]
    P+=kid(220,520,"h",24)[:1]
    P+=[("s b",_sq(400,520,180,120)),("s","M420 560 h140 M420 600 h100"),("s b",_tick(540,620,0.8))]
    return P
def twins():
    P=kid(230,420,"h",28)+kid(450,420,"h",28)
    P+=[("s b",star(340,290,1.0)),("s","M300 330 q40 20 80 0")]
    P+=[("s","M130 640 h200"),("s b",_sq(150,600,30,40)),("s b",_sq(190,600,30,40)),("s b",_sq(230,600,30,40))]
    P+=[("s b","M420 640 q20 -90 40 0"),("s b",circ(470,540,14)),("s","M500 640 q-10 -60 20 -80")]
    return P
def jameslange():
    P=kid(200,460,"o")
    P+=[("s b",_heart(470,340,1.4)),("s","M470 388 v30 M470 418 l-20 30 M470 418 l20 30")]
    P+=[("s b",_arrow(470,300,470,250)),("s b",_arrow(430,340,340,340))]
    P+=[("s","M300 400 l-24 -12 M300 400 l-4 -26")]
    return P
def cannonbard():
    P=kid(210,470,"o")
    P+=[("s b",_heart(340,380,0.9)),("s",circ(520,380,50))]
    P+=[("s b",_arrow(300,380,250,380)),("s b",_arrow(560,350,560,300)),("s","M610 330 l-16 -26 M610 330 l-28 -14")]
    P+=[("s b",_arrow(360,380,460,380)),("s b",_arrow(450,380,370,380))]
    return P
def venting():
    P=kid(220,470,"s")
    for i,(x,y,r) in enumerate(((420,320,16),(470,280,12),(530,330,14),(400,380,10))):
        P.append(("s b",circ(x,y,r)))
    P+=[("s","M150 620 q40 -30 80 0"),("s b",_arrow(300,560,480,560)),("s b",_arrow(480,600,300,600))]
    return P
def reappraise():
    P=[("s","M110 320 q40 -60 110 -20 q30 20 60 10"),("s b",_heart(150,290,0.6))]
    P+=[("s b",_arrow(300,340,430,340)),("s b",circ(520,320,60)),("s","M495 320 q25 -18 50 0")]
    P+=kid(340,500,"h")
    P+=[("s b",_bulb(200,540,24))]
    return P
def fluidintel():
    P=kid(180,470,"h")
    P+=[("s b","M480 330 q-30 10 -26 40 q4 28 30 26 q22 -2 20 -30 q-2 -30 -24 -36 z")]
    P+=[("s b","M480 430 h-40 v40 h40 z M440 470 h30 M450 450 h40 v40 h-40 z")]
    P+=[("s b",_arrow(320,380,420,380)),("s",star(560,300,0.7))]
    return P
def triarchic():
    P=[("s b","M340 280 L180 560 L500 560 z")]
    P+=[("s b",_bulb(340,330,20)),("s",circ(240,500,26)),("s b","M420 480 h50 v40 h-50 z")]
    P+=[("s",star(340,430,0.8))]
    return P
def selfeff():
    P=[("s b","M150 640 l60 -90 l60 90 z"),("s b",_sq(190,560,60,60))]
    P+=[("s b",star(220,470,0.9)),("s","M220 500 v-40")]
    P+=[("s b",_person(520,480,1.1)),("s b","M470 380 l-20 -40 M510 380 l20 -40"),("s",circ(500,320,26))]
    return P
def premack():
    P=[("s b",_sq(130,420,180,140)),("s","M150 470 h80 M150 510 h80 M150 445 h50")]
    P+=[("s b",_arrow(340,490,440,490))]
    P+=[("s b",circ(530,470,50)),("s","M560 430 l30 -30 M560 430 l34 -10")]
    P+=[("s b",star(530,560,0.7))]
    return P
def reciproc():
    P=kid(340,430,"h",30)
    P+=[("s b","M200 620 h180"),("s b",_sq(160,620,30,50)),("s b",_sq(240,620,30,50))]
    P+=[("s b",_arrow(240,560,300,500)),("s b",_arrow(400,500,460,560)),("s b",_arrow(470,600,290,640))]
    P+=[("s",star(540,380,0.8)),("s",circ(170,330,40)),("s b",_arrow(210,360,300,420))]
    return P
def yerkes():
    P=[("s b","M150 640 q0 -300 190 -300 q190 0 190 300"),("s","M110 640 H570")]
    P+=[("s b",star(340,290,0.8)),("s","M340 320 v80")]
    P+=[("s","M150 640 q10 20 30 10 M530 640 q10 20 30 10")]
    P+=kid(560,480,"n",22)[:1]
    return P
def pygmalion():
    P=[("s b",_person(160,420,1.2))]
    P+=[("s","M230 400 L430 340"),("s","M410 336 l20 4 M410 348 l22 -8")]
    P+=kid(520,470,"h",26)
    P+=[("s b",star(520,330,0.9)),("s b","M500 360 v40 M520 360 v50")]
    P+=[("s b","M150 620 h140 l-20 40 h-140 z")]
    return P
def superego():
    P=kid(180,470,"n")
    P+=[("s b",_person(520,450,1.1)),("s b",circ(470,560,14)),("s b",_arrow(500,560,200,560))]
    P+=[("s b","M300 320 l-20 40 M300 320 l6 -30 M280 300 l16 -14")]
    P+=[("s b","M340 640 h200"),("s","M360 610 q30 20 60 0")]
    return P
def tokenecon():
    P=kid(180,470,"h")
    P+=[("s b",star(340,330,0.8)),("s b",star(400,390,0.6)),("s b",star(340,450,0.6))]
    P+=[("s b",_arrow(430,400,520,400))]
    P+=[("s b","M520 350 h90 v100 h-90 z M535 380 h60 M535 410 h60")]
    P+=[("s b",star(560,300,0.9)),("s","M530 640 h100 M540 640 v-30 M590 640 v-30 M620 640 v-30")]
    return P
def abcfunc():
    P=[("s b",_sq(110,340,140,160)),("s b",circ(180,420,26)),("s","M180 394 v-16 M180 410 l14 -8 M180 410 l-14 -8")]
    P+=[("s b",_arrow(260,420,330,420))]
    P+=kid(400,440,"s",26)[:2]
    P+=[("s b",_arrow(470,420,540,420))]
    P+=[("s b",star(590,400,0.8)),("s","M120 640 h180"),("s","M540 580 h90")]
    return P
def gagne9():
    P=[("s b",_bulb(150,320,22)),("s",circ(150,400,20))]
    P+=[("s b",_arrow(180,350,240,350))]
    P+=[("s b",_sq(250,320,110,60)),("s","M270 350 h70")]
    P+=[("s b",_arrow(370,350,430,350))]
    P+=[("s b","M440 300 h130 v100 h-130 z M460 330 h90 M460 370 h60")]
    P+=[("s b",_arrow(500,410,500,470))]
    P+=[("s b",_tick(500,500,1.2)),("s","M120 640 h400")]
    return P
def testingeff():
    P=kid(180,470,"h")
    P+=[("s b",_sq(330,300,120,80)),("s","M350 340 h80")]
    P+=[("s b","M330 420 h110 v-40 h110 v40 h110 v-40")]
    P+=[("s b",_tick(560,450,0.9)),("s b",star(500,320,0.7))]
    P+=[("s","M350 560 h180 M350 560 l50 40 M530 560 l-50 40")]
    return P
def leitner():
    P=[("s b",_sq(120,420,130,110)),("s b",_sq(280,440,130,90)),("s b",_sq(440,460,130,70))]
    for x in (135,295,455):
        P.append(("s",f"M{x} 400 h80"))
    P+=[("s b",_arrow(250,470,280,470)),("s b",_arrow(410,500,440,500)),("s b",_arrow(430,540,150,480))]
    P+=[("s b",star(340,310,0.8))]
    return P
def loci():
    P=[("s b","M140 340 h400 v300 h-400 z"),("s b","M140 440 h400"),("s b","M340 340 v300")]
    P+=[("s b",_sq(170,380,60,40)),("s b",circ(440,400,26)),("s b","M420 530 l30 30 l-30 30 l-30 -30 z")]
    P+=[("s b",_arrow(270,380,390,390)),("s b",_arrow(400,510,460,520)),("s","M540 640 h-380")]
    return P
def depthproc():
    P=[("s",_sq(120,300,200,140)),("s","M145 345 h150")]
    P+=[("s b",_sq(360,300,200,140)),("s b","M385 340 h150 M385 375 h120 M385 410 h150")]
    P+=[("s b",_arrow(330,370,350,370)),("s b",_arrow(200,450,200,560)),("s b",_arrow(460,450,460,560))]
    P+=[("s","M150 600 h380")]
    return P
def cogload():
    P=kid(200,480,"o",26)
    P+=[("s b","M120 400 h130 l-14 80 h-102 z M130 400 v-60 M240 400 v-40")]
    P+=[("s b",_arrow(290,440,390,440))]
    P+=[("s b","M400 420 h60 v40 h-60 z")]
    P+=[("s",circ(540,430,60)),("s b",_tick(555,415,0.9))]
    return P
def attspan():
    P=[("s b",_clockface(180,400,44))]
    P+=[("s","M270 350 h90 v100 h-90 z"),("s b","M390 350 h60 v100 h-60 z"),("s b","M470 350 h60 v100 h-60 z"),("s b","M550 350 h60 v100 h-60 z")]
    P+=[("s",star(320,300,0.8)),("s b",_arrow(270,530,550,530))]
    P+=kid(600,620,"n",20)[:1]
    return P
def illusion():
    P=[("s",circ(340,290,40)),("s","M340 270 q20 -20 40 0 M320 290 l40 0")]
    P+=[("s","M160 420 h160"),("s","M160 420 l30 14 M160 420 l30 -14 M320 420 l-30 14 M320 420 l-30 -14")]
    P+=[("s","M440 470 h160"),("s","M440 470 l30 14 M440 470 l30 -14 M600 470 l-30 14 M600 470 l-30 -14")]
    P+=[("s b",_arrow(240,470,240,610)),("s b",_arrow(520,510,520,610)),("s b",_sq(210,610,60,30))]
    return P
def sensadapt():
    P=[]
    P+=[("s b","M140 320 h280 v300 h-280 z"),("s","M140 420 h280 M140 520 h280")]
    P+=[("s b",circ(280,370,34)),("s",circ(280,370,18))]
    P+=[("s b",circ(200,470,30)),("s b",circ(360,470,30)),("s",star(470,300,0.8)),("s b",circ(560,340,26))]
    P+=[("s b",_arrow(420,380,540,380))]
    return P
def forgetcur():
    P=[]
    P+=[("s","M110 640 H570"),("s b","M130 330 q120 -40 200 90 q80 130 220 220")]
    P+=[("s b",_arrow(180,310,240,350)),("s b",_arrow(330,420,400,500)),("s b",_arrow(500,560,550,610))]
    P+=[("s b","M450 300 h100 v-40 h100 v40 h-100 z"),("s","M465 280 v-20 M495 280 v-20 M525 280 v-20 M550 280 v-20")]
    return P
def permanence():
    P=[]
    P+=kid(180,470,"h",30)
    P+=[("s b","M330 560 l-26 -40 h52 z M356 520 l-26 40 h52 z")]
    P+=[("s b",_sq(330,560,104,60)),("s b",circ(382,600,22))]
    P+=[("s b",_arrow(280,540,350,580)),("s","M300 530 q30 10 40 40")]
    return P
def workback():
    P=[]
    P+=[("s b","M140 300 h400 v340 h-400 z M210 380 l90 60 l-90 60 z"),("s b","M280 300 l160 0")]
    P+=[("s b",_arrow(560,610,500,560)),("s b",_arrow(500,560,440,510)),("s b",_arrow(440,510,380,460))]
    P+=[("s",star(180,340,0.7)),("s b",_sq(170,600,60,44))]
    return P
def learncurve():
    P=[]
    P+=[("s","M110 640 H580"),("s b","M130 620 q80 -160 200 -180 q160 -20 240 -140")]
    P+=[("s b",star(510,320,0.9)),("s b",_arrow(240,520,330,430)),("s b",_arrow(430,420,520,340))]
    P+=[("s","M420 620 h130 M420 620 q10 -60 130 -60")]
    return P
def wholemeth():
    P=[]
    P+=[("s b",note(180,400)),("s b",note(260,360)),("s b",note(340,320))]
    P+=[("s b",_arrow(400,320,460,380))]
    P+=[("s b",_sq(460,340,120,110)),("s","M480 380 h80 M480 420 h50")]
    P+=[("s b",_arrow(460,560,400,560)),("s b",_sq(300,520,120,80)),("s",_tick(560,500,0.8))]
    return P
def drivecut():
    P=[]
    P+=kid(180,480,"s")
    P+=[("s b","M340 420 h130 v40 h-130 z"),("s b","M360 470 h90 M400 420 v50")]
    P+=[("s b",_arrow(520,430,580,430))]
    P+=[("s b","M520 480 h110 M550 480 v-60 M600 480 v-60"),("s b",_heart(560,380,0.7))]
    return P
def oneshot():
    P=[]
    P+=kid(190,470,"o")
    P+=[("s b","M400 380 q30 -14 60 0 l-14 70 h-32 z"),("s","M430 390 l-18 -30 M430 390 l22 -28 M430 390 v-36")]
    P+=[("s b",_arrow(320,480,380,440)),("s b",_arrow(470,470,530,510))]
    P+=[("s","M470 500 l-30 30 M470 530 l30 -30")]
    return P
def latent():
    P=[]
    P+=[("s b","M140 300 h400 v340 h-400 z")]
    P+=[("s","M180 600 h130 v-130 h130 v130 h70")]
    P+=[("s b",circ(450,360,26)),("s","M450 386 v-14 M450 372 l12 -8 M450 372 l-12 -8")]
    P+=[("s b",star(240,380,0.7)),("s b",_arrow(280,560,340,560))]
    return P
def cogmap():
    P=[]
    P+=[("s b","M120 330 h440 v310 h-440 z"),("s","M120 410 h440")]
    P+=[("s b","M170 560 q100 -140 200 -60 q90 70 170 -20")]
    P+=[("s b",_arrow(300,480,360,440)),("s b",_arrow(470,470,520,450))]
    P+=[("s b",circ(180,370,22)),("s b","M340 350 h60 v40 h-60 z"),("s",star(540,360,0.7)),("s b",_sq(240,480,60,40))]
    return P
def infoproc():
    P=[]
    P+=[("s b",_sq(110,380,130,120)),("s","M140 420 h70 M140 460 h70"),("s",circ(175,340,16))]
    P+=[("s b",_arrow(250,440,340,440))]
    P+=[("s b",_sq(350,400,100,80)),("s","M370 440 h60")]
    P+=[("s b",_arrow(460,440,550,440))]
    P+=[("s b","M560 380 h60 v120 h-60 z M575 410 h30 M575 445 h30 M575 480 h30")]
    return P
def polya():
    P=[]
    P+=[("s b",_sq(120,330,120,70)),("s","M140 365 h80")]
    P+=[("s b",circ(240,480,34)),("s","M240 450 q30 -30 60 0"),("s b",_arrow(290,500,360,500))]
    P+=[("s b","M370 450 h90 v70 h-90 z"),("s","M400 480 h30 M415 465 v30"),("s b",_arrow(470,500,530,500))]
    P+=[("s b",_tick(540,480,1.3))]
    return P
def performance():
    P=[]
    P+=kid(170,470,"h",26)
    P+=[("s b","M360 340 h40 v90 l40 40 h-120 l40 -40 z"),("s b","M410 300 q-10 -30 20 -30")]
    P+=[("s b",_person(540,420,0.9)),("s b",_person(590,450,0.7)),("s b",star(320,300,0.8))]
    P+=[("s","M220 540 q60 30 130 10")]
    return P
def checklist():
    P=[("s b",_sq(330,300,240,340)),("s b","M310 330 h-30 v280 h30")]
    for i in range(4):
        y=380+i*60
        P+=[("s","M360 %d h170"%y)]
    P+=[("s b",_tick(360,380,0.8)),("s b",_tick(360,440,0.8)),("s b",_tick(360,500,0.8))]
    P+=kid(170,470,"n",26)[:2]
    P+=[("s b","M260 520 l60 -30")]
    return P
def ratingscale():
    P=[("s b",_sq(320,320,300,120)),("s","M340 380 h80")]
    P+=[("s b",star(450,380,0.8)),("s b",star(510,380,0.8)),("s b",star(570,380,0.8))]
    P+=[("s",star(390,380,0.8)),("s",star(390,380,0.4))]
    P+=kid(180,480,"h",26)
    P+=[("s b",_arrow(280,520,350,410))]
    return P
def haloeffect():
    P=[]
    P+=[("s",circ(340,290,44)),("s","M340 250 q20 -20 40 0")]
    for i,x in enumerate((150,310,470)):
        P+=[("s",_sq(x,420,110,130)),("s b",_tick(x+20,470,0.7))]
        P+=[("s","M%d 470 h60"%(x+20))]
    P+=[("s b",star(500,300,1.0)),("s b","M400 330 l80 40")]
    return P
def cronbach():
    P=[]
    P+=[("s","M130 340 h420")]
    for i in range(4):
        y=400+i*55
        P+=[("s b" if i%2==0 else "s","M180 %d h300"%y)]
    P+=[("s b","M170 380 v250 M170 380 h30 M170 630 h30")]
    P+=[("s b",_tick(540,420,1.0)),("s b",_tick(540,500,1.0))]
    P+=[("s b",_arrow(200,480,320,480)),("s b",_arrow(320,480,440,480))]
    return P
def markscheme():
    P=[]
    P+=[("s",_sq(150,300,240,320)),("s b","M180 350 h180 M180 410 h140 M180 470 h160")]
    P+=[("s b",_sq(430,320,90,60)),("s b",_tick(450,340,0.8))]
    P+=[("s b","M430 450 h90 M430 470 h90")]
    P+=[("s b",_arrow(360,420,430,420))]
    P+=[("s b",_sq(440,520,70,90)),("s","M455 545 h40 M455 575 h40")]
    return P
def difficulty():
    P=[]
    P+=[("s",_sq(130,280,180,120)),("s","M155 320 h130")]
    dots=[]
    for i in range(10):
        x=150+(i%5)*40; y=400+(i//5)*40
        P+=[("s b" if i<8 else "s",circ(x,y,12))]
    P+=[("s b",_arrow(390,420,470,420))]
    P+=[("s b",_sq(480,380,110,80)),("s","M500 420 h70")]
    P+=[("s b",star(530,300,0.7))]
    return P
def distracteff():
    P=[]
    P+=[("s",_sq(300,300,300,90)),("s","M320 345 h90")]
    for i,x in enumerate((140,300,460)):
        P+=[("s b" if i==1 else "s",_sq(x,430,130,50))]
    for y in (530,570,610):
        P+=[("s b",_arrow(200,y,340,470))]
    P+=[("s b",_arrow(560,530,420,470)),("s","M560 530 l-18 -12 M560 530 l-24 4")]
    return P
def skewness():
    P=[]
    P+=[("s","M110 640 H580"),("s","M150 640 V300")]
    P+=[("s b","M150 400 q140 -60 180 -100 q60 30 240 340")]
    P+=[("s b",star(200,330,0.8)),("s","M150 480 h-30 M560 400 h30")]
    P+=[("s",circ(560,440,20))]
    return P
def semeas():
    P=[]
    P+=[("s",circ(340,450,120)),("s b",circ(340,450,60)),("s b",circ(340,450,14))]
    for x,y in ((310,400),(370,420),(330,480)):
        P+=[("s",circ(x,y,8))]
    P+=[("s b","M460 330 h110 v-30 h30")]
    P+=[("s b",_arrow(480,330,480,410))]
    P+=[("s",star(550,540,0.7))]
    return P
def stddev():
    P=[]
    P+=[("s","M110 450 H570"),("s b",_sq(120,300,40,150)),("s b",_sq(520,300,40,150))]
    for x in (200,240,280,320,360,400,440):
        y = 450 if 280<=x<=360 else (410 if 240<=x<=400 else 370)
        P+=[("s",circ(x,y,9))]
    P+=[("s b",_arrow(160,420,200,420)),("s b",_arrow(530,420,490,420))]
    return P
def completion():
    P=[]
    P+=[("s b",_sq(140,330,400,240)),("s b","M170 380 h120"),("s","M300 380 h60"),("s b","M370 380 h140")]
    P+=[("s b","M170 450 h90"),("s","M270 450 h70"),("s b","M350 450 h140")]
    P+=[("s b",_arrow(360,570,300,460)),("s b","M480 590 h60")]
    P+=kid(170,560,"n",22)[:1]
    return P
def itemanalysis():
    P=[]
    P+=[("s",_sq(130,280,150,110)),("s","M150 320 h110")]
    P+=[("s b",circ(300,330,40)),("s","M300 370 l-30 60")]
    for i,h in enumerate((60,100,80,40)):
        P+=[("s b" if i==1 else "s",_sq(390+i*60,640-h,40,h))]
    P+=[("s","M370 640 H610")]
    P+=[("s b",_arrow(320,340,380,380))]
    return P
def notebookassess():
    P=[]
    P+=[("s b","M160 340 l30 -40 h60 l-30 40 z"),("s b","M220 340 l30 -40 h60 l-30 40 z")]
    for i in range(3):
        x=160+i*60
        P+=[("s","M%d 340 v250 h60 v-250 z"%(x,))]
    P+=[("s b",_tick(420,420,1.0)),("s b",_tick(420,500,1.0))]
    P+=kid(520,470,"n",24)[:2]
    P+=[("s b",_sq(400,340,90,60)),("s","M420 375 h50")]
    return P
def lessonplan():
    P=[("s",_sq(200,290,280,360))]
    P+=[("s b","M220 320 h240 M220 380 h180")]
    P+=[("s b",star(240,450,0.6)),("s b",_sq(280,430,60,40)),("s b",_clockface(430,450,28)),("s b",_tick(530,450,0.9))]
    P+=[("s","M220 520 h220")]
    P+=kid(560,470,"n",22)[:1]
    return P
def variety():
    P=[]
    P+=[("s b","M180 340 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0"),("s b",_sq(280,310,60,60)),("s b",star(430,340,0.9))]
    P+=[("s","M160 440 q-20 -30 10 -50 q30 -20 50 10 M520 440 q20 -30 -10 -50 q-30 -20 -50 10")]
    P+=[("s b",_arrow(180,360,280,340)),("s b",_arrow(340,340,390,340)),("s b",_arrow(470,360,530,400))]
    P+=kid(300,540,"h",26)
    return P
def jigsaw():
    P=[]
    P+=[("s b","M150 300 h140 v90 h90 v140 h-90 v90 h-140 v-90 h-90 v-140 h90 z")]
    P+=[("s b",circ(360,400,10)),("s b",circ(150,400,10))]
    P+=kid(200,580,"h",22)[:1]
    P+=kid(480,580,"h",22)[:1]
    P+=[("s b",_arrow(240,560,430,560))]
    return P
def pairtalk():
    P=[]
    P+=kid(200,440,"h",26)+kid(480,440,"h",26)
    P+=[("s b","M250 340 h130 v70 h-130 z"),("s","M300 380 h60")]
    P+=[("s b","M420 520 h130 v70 h-130 z"),("s","M470 560 h60")]
    P+=[("s b",_arrow(340,400,420,540)),("s b",_arrow(500,520,290,410))]
    return P
def choicetheory():
    P=[]
    P+=[("s b","M150 300 h90 v300 h-90 z M160 330 h70 M160 380 h70"),("s","M150 450 h90"),("s b",_arrow(155,600,155,660)),("s b",_arrow(235,660,235,600))]
    P+=[("s b","M440 300 h90 v300 h-90 z M450 330 h70 M450 380 h70"),("s","M440 450 h90")]
    P+=kid(340,470,"h",26)
    P+=[("s b",_arrow(290,520,240,520)),("s b",_arrow(390,520,440,520))]
    return P
def logconseq():
    P=[]
    P+=[("s b",_sq(150,320,160,150)),("s","M170 360 h50 M170 400 h40 M170 440 h60")]
    P+=[("s","M180 470 l-20 26 M310 470 l20 26"),("s b",_arrow(330,400,430,400))]
    P+=[("s b",_sq(450,320,160,150)),("s b",_tick(470,390,0.9)),("s","M470 440 h100")]
    P+=kid(560,560,"h",24)[:2]
    return P
def assertive():
    P=[]
    P+=[("s b",_person(180,400,1.2)),("s","M120 560 H620"),("s b","M120 560 l-24 0 M120 560 l24 0")]
    P+=[("s b","M230 340 h100 v60 h-100 z")]
    P+=[("s","M250 370 h60")]
    P+=kid(420,560,"n",22)[:1]+kid(520,560,"n",22)[:1]
    P+=[("s b",star(470,320,0.8))]
    return P
def choiceboard():
    P=[]
    P+=[("s b",_sq(130,290,300,340)),("s","M150 320 h260")]
    for i,(x,y,w,h) in enumerate(((160,350,60,70),(240,350,60,70),(320,350,60,70),(160,450,60,100),(240,450,60,60),(320,450,60,50))):
        P+=[("s b" if h==70 else "s",_sq(x,y,w,h))]
    P+=[("s b",star(300,470,0.6))]
    P+=kid(520,470,"h",26)
    P+=[("s b",_arrow(470,520,440,520))]
    return P
def tpack():
    P=[]
    P+=[("s b",circ(260,400,80)),("s b",circ(420,400,80)),("s b",circ(340,510,80))]
    P+=[("s b",_sq(240,380,44,40)),("s b",circ(420,380,22)),("s b","M320 490 h44 v40 h-44 z")]
    P+=[("s b",star(340,430,0.7))]
    return P
def lessonstudy():
    P=[]
    P+=[("s b",_sq(130,330,180,120)),("s","M150 370 h140 M150 410 h100")]
    P+=[("s b",_person(430,380,1.0)),("s b","M370 510 h120 v60 h-120 z"),("s","M390 540 h80")]
    P+=[("s b",_arrow(320,400,360,390)),("s b",_arrow(460,510,300,510))]
    P+=[("s b",_clockface(560,340,30))]
    return P
def storytell():
    P=[]
    P+=[("s b","M150 420 l170 -60 l170 60 l-170 60 z"),("s","M190 420 h240 M230 440 h160")]
    P+=[("s b","M400 280 h140 v100 h-140 z"),("s","M430 330 h80 M430 360 h50"),("s b",star(500,300,0.5))]
    P+=kid(200,580,"h",24)[:1]+kid(300,580,"h",24)[:1]
    P+=[("s b",_arrow(380,380,400,350))]
    return P
def demo():
    P=[]
    P+=[("s b",_person(180,400,1.2)),("s","M240 470 l80 60")]
    P+=[("s b","M400 430 q30 -14 60 0 l-14 70 h-32 z"),("s","M430 440 l-16 -26 M430 440 l20 -24 M430 440 v-32")]
    P+=[("s b",_arrow(300,380,380,420)),("s b",_arrow(300,440,380,450))]
    P+=kid(520,500,"h",22)[:1]+kid(590,520,"h",22)[:1]
    return P
def addie():
    P=[]
    for i,(x,y) in enumerate(((170,330),(350,300),(530,330),(460,560),(250,560))):
        P+=[("s b" if i%2==0 else "s",circ(x,y,44)),("s","M%d %d h40"%(x-20,y))]
    P+=[("s b",_arrow(214,330,306,300)),("s b",_arrow(394,300,486,330)),("s b",_arrow(500,370,440,520)),("s b",_arrow(400,560,310,560))]
    P+=[("s b",star(170,330,0.5)),("s b",_tick(350,296,0.8))]
    return P
def lessontime():
    P=[]
    P+=[("s b",_clockface(300,380,90))]
    P+=[("s","M300 380 L300 320 M300 380 L360 410")]
    P+=[("s b","M150 320 h50 M430 450 h50 M470 310 h50")]
    P+=[("s b",_arrow(180,340,230,360)),("s b",_arrow(490,330,420,340))]
    P+=kid(560,560,"n",24)[:2]
    P+=[("s","M470 640 h130")]
    return P



def dyslexia():
    P=kid(180,470,"o",26)
    P+=[("s b",_sq(350,300,240,160)),("s","M380 350 h60 M470 350 q30 -20 60 0 M380 420 h150")]
    P+=[("s","M430 470 q-30 -20 0 -44 M500 470 q30 -20 0 -44")]
    P+=[("s b",_arrow(310,510,380,420))]
    return P
def dyscalc():
    P=kid(180,470,"s",26)
    P+=[("s b","M340 330 h200 M340 330 v220"),("s","M340 380 h200 M340 440 h200 M340 500 h200")]
    for x in (390,490):
        P+=[("s",circ(x,600,20)),("s",circ(x,415,18)),("s b",circ(x-26,355,14)),("s b",circ(x+30,470,14))]
    P+=[("s","M500 600 l40 -40 M500 560 l40 40")]
    return P
def rti():
    P=[("s b",_sq(170,560,340,80)),("s b",_sq(230,470,220,80)),("s b",_sq(290,380,100,80))]
    P+=[("s b",_arrow(280,600,340,540)),("s b",_arrow(340,500,340,450))]
    P+=[("s b",star(340,340,0.7))]
    P+=kid(560,470,"h",24)[:1]
    P+=[("s b",_arrow(500,500,540,500))]
    return P
def visualsched():
    P=[]
    P+=[("s b","M120 420 h440 M120 460 h440")]
    for i,x in enumerate((160,300,440)):
        P+=[("s b" if i==1 else "s",_sq(x,340,80,80))]
        P+=[("s b" if i==0 else "s",f"M{x} 460 l-24 -36 h48 z")]
        P+=[("s",circ(x+40,470,14))]
    P+=kid(170,590,"n",22)[:1]
    P+=[("s b",_arrow(220,600,280,470))]
    return P
def socialstory():
    P=[]
    P+=[("s b",_sq(130,300,140,160)),("s b",_sq(290,300,140,160)),("s b",_sq(450,300,140,160))]
    for x in (170,330,490):
        P+=[("s",circ(x,360,20)),("s","M%d 400 h44"%(x-22))]
    P+=[("s","M310 460 h44 M310 480 l30 26 M354 480 l-30 26")]
    P+=kid(200,580,"h",24)[:1]+kid(480,580,"h",24)[:1]
    P+=[("s b",_arrow(260,540,440,540))]
    return P
def lre():
    P=[]
    P+=[("s b","M300 280 h240 v400 h-240 z"),("s b","M300 280 h240")]
    P+=[("s b","M360 680 l60 -60 h160 v60 z")]
    P+=kid(180,470,"h",26)
    P+=[("s b",_arrow(250,510,330,510))]
    P+=[("s b",_heart(540,340,0.8)),("s b",star(490,420,0.7))]
    return P
def rings3():
    P=[]
    P+=[("s b",circ(280,420,90)),("s b",circ(400,420,90)),("s b",circ(340,510,90))]
    P+=[("s b",star(340,440,0.8))]
    P+=[("s",circ(200,340,30)),("s","M310 330 h40 v40 h-40 z"),("s","M480 300 l40 40 l-40 40 l-40 -40 z")]
    return P
def earlydetect():
    P=[]
    P+=[("s b",_sq(300,400,140,180)),("s","M300 460 h140")]
    P+=[("s b",_arrow(370,420,340,400)),("s b",_arrow(440,420,400,400))]
    P+=[("s",circ(160,400,60)),("s","M160 400 l40 -30")]
    P+=[("s b",_bulb(500,330,26)),("s b",star(220,300,0.8))]
    P+=kid(500,560,"n",24)[:2]
    return P
def pragmatism():
    P=[]
    P+=[("s b",_person(180,420,1.1)),("s b","M340 360 h40 v90 l20 30 h-80 l20 -30 z")]
    P+=[("s b","M460 330 h140 v120 h-140 z"),("s","M480 380 h100 M480 430 h70")]
    P+=[("s b",_arrow(280,470,340,450)),("s b",_arrow(440,470,460,440))]
    P+=[("s b",star(530,290,0.7))]
    return P
def tabula():
    P=[]
    P+=[("s b",_sq(240,300,280,340)),("s b","M270 360 h120 M270 420 h150 M270 480 h100 M270 540 h140")]
    P+=[("s b","M170 470 l40 -60 M150 500 l70 0")]
    P+=[("s b",circ(560,400,44)),("s","M560 360 q30 -30 60 0")]
    P+=[("s b",_arrow(215,480,240,440))]
    return P
def herbart():
    P=[]
    P+=[("s b","M120 660 v-60 h120 v-60 h120 v-60 h120 v-60 h120"),("s","M120 660 H600")]
    P+=[("s b",_bulb(180,560,20)),("s",circ(300,530,20)),("s b","M400 520 h40 v30 h-40 z"),("s b",_tick(520,480,0.9)),("s b",star(560,380,0.6))]
    P+=[("s b",_arrow(150,460,560,460))]
    return P
def criticalped():
    P=[]
    P+=[("s b",_person(160,400,1.2)),("s b","M230 380 l60 -40 M270 380 l30 -10 M250 400 l40 40")]
    P+=[("s b","M360 300 h200 v80 h-200 z"),("s","M390 340 h140")]
    P+=[("s b",_arrow(300,420,360,360)),("s b",_arrow(460,380,300,430))]
    P+=kid(500,560,"h",24)[:1]+kid(580,580,"h",20)[:1]
    P+=[("s b",star(300,540,0.7)),("s b","M140 640 h140")]
    return P
def khaldun():
    P=[]
    P+=[("s b",_person(180,420,1.2)),("s","M210 390 q20 30 60 20")]
    P+=[("s b","M340 330 h160 v60 h-160 z"),("s b","M340 410 h160 v60 h-160 z"),("s b","M340 490 h160 v60 h-160 z")]
    P+=[("s b",_arrow(300,470,340,470)),("s b","M560 300 h50 v140 h-50 z")]
    P+=[("s","M570 330 h30 M570 370 h30 M570 410 h30")]
    return P
def andragogy():
    P=[]
    P+=[("s b",_person(180,430,1.2)),("s b","M250 460 h-50 v-40 h50 z")]
    P+=[("s b",circ(450,380,60)),("s","M450 380 l-50 -40 M450 380 l50 -40 M450 380 l-40 50 M450 380 l40 50 M450 380 v60")]
    P+=[("s b",_arrow(280,470,380,430)),("s b",star(560,300,0.7)),("s b",_sq(520,500,100,70)),("s","M540 535 h60")]
    return P
def halluc():
    P=[]
    P+=[("s b",_sq(200,350,180,240)),("s b",circ(290,430,50)),("s","M270 420 a8 8 0 1 0 0.1 0 M310 420 a8 8 0 1 0 0.1 0")]
    P+=[("s b","M440 320 h160 v100 h-160 z"),("s","M470 370 q50 -40 100 0 q-50 40 -100 0")]
    P+=[("s b",_arrow(390,380,440,380))]
    P+=[("s","M520 440 l-24 24 M544 464 l-24 -24")]
    return P
def promptcraft():
    P=[]
    P+=[("s b","M150 300 h140 v70 h-140 z"),("s","M175 335 q40 -20 90 0")]
    P+=[("s b",_arrow(300,335,380,335))]
    P+=[("s b","M390 280 h170 v110 h-170 z"),("s","M415 315 h120 M415 350 h90"),("s b",_tick(520,300,0.7))]
    P+=[("s b","M250 470 h180 v70 h-180 z"),("s b","M470 470 h180 v70 h-180 z")]
    P+=[("s b",_arrow(430,505,470,505))]
    return P
def adaptivetest():
    P=[]
    P+=[("s b",_sq(140,330,240,300)),("s","M165 370 h190 M165 470 h190")]
    P+=[("s b",_arrow(380,420,500,370)),("s b",_arrow(380,420,500,470))]
    P+=[("s b","M500 320 h100 v80 h-100 z"),("s b","M500 440 h100 v80 h-100 z")]
    P+=[("s",star(570,300,0.6)),("s",star(570,420,0.6))]
    P+=[("s b",_arrow(340,480,340,560)),("s b","M310 560 h60")]
    return P
def falsedilemma():
    P=[]
    P+=[("s","M340 300 v320")]
    P+=[("s b","M150 620 h130 v-320 h-130 z"),("s b","M400 620 h130 v-320 h-130 z")]
    P+=[("s b",_arrow(340,340,280,420)),("s b",_arrow(340,340,400,420))]
    P+=kid(340,560,"o",22)[:1]
    P+=[("s","M300 640 h80 M300 640 q40 -30 80 0")]
    return P
def confirmbias():
    P=[]
    P+=[("s b","M250 300 h80 l60 140 h-140 h0 z"),("s b","M250 440 h200 v-200")]
    P+=[("s",_sq(130,340,60,40)),("s",_sq(130,420,60,40)),("s",_sq(130,500,60,40)),("s",_sq(130,580,60,40))]
    P+=[("s b",_arrow(190,360,260,460)),("s","M190 440 l40 30 M190 520 l50 -10 M190 600 l55 -60")]
    P+=[("s b",_tick(420,520,0.9)),("s","M470 520 h100")]
    return P
def prioritymatrix():
    P=[]
    P+=[("s","M170 300 V620 M170 460 H610")]
    P+=[("s b",_sq(180,310,120,130)),("s",_sq(310,310,120,130)),("s",_sq(180,480,120,130)),("s",_sq(310,480,120,130))]
    P+=[("s b",star(240,375,0.7)),("s",_sq(450,320,140,60)),("s",_sq(450,480,140,60))]
    P+=[("s b",_arrow(560,350,440,375)),("s b",_arrow(560,510,440,545))]
    return P
def cornellnotes():
    P=[]
    P+=[("s b",_sq(150,300,380,320))]
    P+=[("s b","M250 300 v320"),("s b","M150 520 h380")]
    P+=[("s","M170 340 h60 M170 380 h60 M170 420 h60")]
    P+=[("s b","M270 340 h240 M270 380 h200 M270 420 h240 M270 460 h180")]
    P+=[("s","M170 545 h180")]
    P+=[("s b",star(500,560,0.7))]
    return P
def deliberate():
    P=[]
    P+=[("s",circ(340,450,120)),("s b",circ(340,450,70)),("s",circ(340,450,30))]
    for x,y in ((320,400),(360,410),(345,480)):
        P+=[("s b",_arrow(240 if x<340 else 460,560 if y>450 else 340,x,y))]
    P+=[("s b",_person(560,560,0.9)),("s b",_arrow(500,520,430,470))]
    return P
def procrast():
    P=[]
    P+=[("s b",_clockface(180,380,60))]
    P+=[("s b",_sq(340,420,120,80)),("s","M360 460 h80")]
    P+=[("s b",_arrow(300,460,340,460)),("s b",_arrow(470,460,560,500))]
    for i,x in enumerate((380,450,520)):
        P+=[("s b",_sq(x,320,50,40))]
    P+=[("s b","M370 270 l-20 -30 M450 270 l20 -30 M520 270 l0 -34")]
    return P
def skimread():
    P=[]
    P+=[("s b",_sq(150,300,300,340)),("s b","M180 350 h180 M180 400 h120")]
    P+=[("s","M180 450 h240 M180 500 h240 M180 550 h200 M180 600 h240")]
    P+=[("s b",_arrow(300,340,420,340)),("s",circ(530,400,40)),("s","M530 390 l24 0")]
    P+=[("s b",_arrow(500,560,360,620))]
    return P
def transflead():
    P=[]
    P+=[("s b",_person(300,380,1.3)),("s b","M240 500 h120 l-14 60 h-92 z")]
    P+=[("s b",star(300,290,1.0)),("s b","M300 320 v-40")]
    P+=[("s b","M150 560 q150 40 300 0"),("s b",_arrow(180,540,160,600)),("s b",_arrow(420,540,440,600))]
    P+=[("s b",_heart(160,640,0.6)),("s b",_heart(440,640,0.6))]
    return P
def sitlead():
    P=[]
    P+=[("s b",_person(180,420,1.2))]
    P+=[("s b",circ(460,360,60)),("s b",_arrow(460,340,490,310)),("s b",_arrow(460,340,430,310)),("s b",_arrow(460,340,460,300))]
    P+=[("s b",_person(360,520,0.8)),("s b",_person(560,520,0.8))]
    P+=[("s b","M420 560 h60"),("s","M420 580 h100")]
    P+=[("s b",_arrow(260,470,340,500)),("s b",_arrow(300,430,540,480))]
    return P
def spiralcur():
    P=[]
    P+=[("s b","M320 480 a40 40 0 1 1 40 40 a70 70 0 1 1 -70 -70 a100 100 0 1 1 100 100")]
    P+=[("s b",star(330,440,0.6)),("s b",star(300,380,0.7)),("s b",star(360,330,0.8))]
    P+=[("s b",_arrow(380,470,430,420)),("s b",_arrow(360,360,400,320))]
    P+=[("s","M150 640 H570")]
    return P
def plc():
    P=[]
    P+=[("s b",circ(340,470,130))]
    for x,y in ((340,340),(200,470),(480,470),(340,600),(250,380),(430,380)):
        P+=[("s b",_person(x,y-20,0.7))]
    P+=[("s b","M270 470 h60 v40 h40 v-40 h40"),("s b",star(340,450,0.5))]
    P+=[("s b",_arrow(430,470,280,470))]
    return P
def integrated():
    P=[]
    P+=[("s b",_sq(130,300,140,190)),("s b",_sq(410,300,140,190)),("s","M150 350 h100 M430 350 h100")]
    P+=[("s b",_arrow(280,400,400,400))]
    P+=[("s b",_sq(240,540,200,120)),("s b",star(340,600,0.9)),("s b",circ(300,500,14)),("s b",_sq(380,490,40,30))]
    P+=[("s b",_arrow(300,490,270,540)),("s b",_arrow(380,520,340,560))]
    return P

SC14={k:v for k,v in dict(criticalwin=criticalwin,longitud=longitud,crosssect=crosssect,mixedmethod=mixedmethod,centerout=centerout,maturate=maturate,attach=attach,growthdemand=growthdemand,twins=twins,jameslange=jameslange,cannonbard=cannonbard,venting=venting,reappraise=reappraise,fluidintel=fluidintel,triarchic=triarchic,selfeff=selfeff,premack=premack,reciproc=reciproc,yerkes=yerkes,pygmalion=pygmalion,superego=superego,tokenecon=tokenecon,abcfunc=abcfunc,gagne9=gagne9,testingeff=testingeff,leitner=leitner,loci=loci,depthproc=depthproc,cogload=cogload,attspan=attspan,illusion=illusion,sensadapt=sensadapt,forgetcur=forgetcur,permanence=permanence,workback=workback,learncurve=learncurve,wholemeth=wholemeth,drivecut=drivecut,oneshot=oneshot,latent=latent,cogmap=cogmap,infoproc=infoproc,polya=polya,performance=performance,checklist=checklist,ratingscale=ratingscale,haloeffect=haloeffect,cronbach=cronbach,markscheme=markscheme,difficulty=difficulty,distracteff=distracteff,skewness=skewness,semeas=semeas,stddev=stddev,completion=completion,itemanalysis=itemanalysis,notebookassess=notebookassess,lessonplan=lessonplan,variety=variety,jigsaw=jigsaw,pairtalk=pairtalk,choicetheory=choicetheory,logconseq=logconseq,assertive=assertive,choiceboard=choiceboard,tpack=tpack,lessonstudy=lessonstudy,storytell=storytell,demo=demo,addie=addie,lessontime=lessontime,dyslexia=dyslexia,dyscalc=dyscalc,rti=rti,visualsched=visualsched,socialstory=socialstory,lre=lre,rings3=rings3,earlydetect=earlydetect,pragmatism=pragmatism,tabula=tabula,herbart=herbart,criticalped=criticalped,khaldun=khaldun,andragogy=andragogy,halluc=halluc,promptcraft=promptcraft,adaptivetest=adaptivetest,falsedilemma=falsedilemma,confirmbias=confirmbias,prioritymatrix=prioritymatrix,cornellnotes=cornellnotes,deliberate=deliberate,procrast=procrast,skimread=skimread,transflead=transflead,sitlead=sitlead,spiralcur=spiralcur,plc=plc,integrated=integrated).items()}
