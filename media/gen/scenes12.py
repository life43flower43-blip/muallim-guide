import math
from scenes import circ, kid, star, note
from scenes10 import _sq, _tick, _bulb, _heart, _person
from scenes11 import _arrow
def _ear(x,y): return f"M{x} {y} q40 -20 36 -60 q-10 -40 -50 -34 q-30 8 -28 40 M{x-10} {y-50} q14 -10 22 6"
def active_listening():
    P=kid(170,450,"n")+kid(520,450,"h")
    P+=[("s","M270 460 q60 -30 130 0"),("s b","M300 330 q18 -26 40 0 q-18 26 -40 0 M320 330 h0.1"),("s b",_arrow(300,640,420,640)),("s b",_arrow(420,680,300,680))]
    return P
def asyncl():
    P=kid(170,450,"h")
    P+=[("s b",_sq(330,300,260,170)),("s","M330 490 h260 M420 490 l-10 40 h110 l-10 -40"),("s b","M440 350 l60 35 l-60 35 z"),
        ("s b",circ(560,600,48)+" M560 600 v-28 M560 600 l20 14"),("s b",_sq(320,580,110,70)+" M320 580 l55 40 l55 -40")]
    return P
def median():
    P=[]
    xs=[150,250,350,450,550]; hs=[60,100,150,200,260]
    for x,h in zip(xs,hs): P.append(("s b" if x==350 else "s",_sq(x-35,640-h,70,h)))
    P+=[("s","M110 640 h500"),("s b","M350 360 v-70 M350 360 l-18 -26 M350 360 l18 -26")]
    P+=[("s","M120 280 h460")]
    return P
def mode():
    P=[("s","M110 660 h500")]
    for x,n in ((150,1),(250,2),(350,5),(450,2),(550,1)):
        for i in range(n): P.append(("s b" if x==350 else "s",circ(x,625-i*58,24)))
    P.append(("s b",star(350,300,0.8)))
    return P
def criterion():
    P=kid(170,450,"n")
    P+=[("s b","M330 360 h260"),("s","M330 400 v-80 M590 400 v-80"),("s b","M330 620 h260"),("s","M460 620 v-130"),
        ("s b",circ(460,470,22)),("s b",_tick(500,330,1.2)),("s","M330 470 h60 M530 470 h60")]
    return P
def gamebased():
    P=kid(170,450,"h")
    P+=[("s b",_sq(330,330,160,110)),("s","M345 385 h40 M365 365 v40"),("s b",circ(445,385,10)+" "+circ(470,370,10)),("s","M300 450 q20 40 70 40 h110 q50 0 70 -40"),
        ("s b",star(540,300,0.7)),("s b",star(590,360,0.5)),("s b","M330 580 h70 v-40 h70 v-40 h70 v-40 h60"),("s b",circ(595,455,14))]
    return P
def casestudy():
    P=kid(170,450,"s")
    P+=[("s b",_sq(330,270,220,290)),("s b","M360 320 h160 M360 370 h160 M360 420 h110"),("s b",circ(470,510,26)+" M470 536 v18"),
        ("s b",circ(560,610,34)+" M552 600 l18 0"),("s b","M540 640 l50 50")]
    return P
def reflection():
    P=kid(170,450,"n")
    P+=[("s b",_sq(340,300,200,260)),("s","M360 270 v50 M520 270 v50 M360 350 h160 M360 400 h160 M360 450 h110"),("s b",_tick(380,505,0.9)),
        ("s b",circ(580,640,46)),("s","M548 672 l-26 34"),("s",circ(580,640,34))]
    return P
def stations():
    P=[]
    for i,(x,y) in enumerate(((140,300),(400,300),(140,520),(400,520))):
        P.append(("s b" if i%2==0 else "s",_sq(x,y,190,150)))
    P+=[("s","M170 350 h130 M170 390 h90"),("s b",circ(500,375,30)),("s b",_tick(190,570,1.2)),("s","M440 580 h110 M440 620 h70")]
    P+=[("s b","M335 375 h60 M335 590 h60 M235 450 v60 M495 450 v60")]
    return P
def advorg():
    P=kid(170,450,"h")
    P+=[("s b","M330 330 q130 -90 260 0 q-60 60 -130 60 q-70 0 -130 -60"),("s","M330 440 h260 M330 500 h260 M330 560 h260"),("s b","M460 395 v35 M460 430 l-12 -16 M460 430 l12 -16"),
        ("s b",_sq(350,590,60,50)+" "+_sq(430,590,60,50)+" "+_sq(510,590,60,50))]
    return P
def spaced():
    P=kid(170,450,"h")
    P+=[("s b",_sq(320,300,270,260))]
    for r in range(4):
        P.append(("s","M320 %d h270"%(300+r*65)))
    for c in range(8): P.append(("s","M%d 300 v260"%(320+c*38)))
    for x,y in ((358,365),(472,430),(586,495),(396,300)): P.append(("s b",_sq(x-38,y,38,65)))
    P+=[("s b",_sq(320,300,38,65))]
    return P
def recognition():
    P=kid(170,450,"n")
    P+=[("s b",_sq(330,300,260,70)),("s","M345 335 h120")]
    for i in range(4):
        y=400+i*68
        P+=[("s",_sq(350,y,230,52)),("s",circ(375,y+26,12))]
    P.append(("s b",_tick(364,505,0.7)))
    return P
def practice_law():
    P=kid(170,450,"h")
    P+=[("s b","M330 640 h280"),("s b","M380 640 v-70 h60 v-70 h60 v-70 h60"),("s","M380 470 q100 -60 200 -50 M565 400 l16 20 l-26 8")]
    for i in range(3): P.append(("s b",circ(360+i*110,665,0.1)+" "+_sq(345+i*110,610,30,30)))
    P+=[("s b",_arrow(330,360,420,300)),("s b",_arrow(420,300,520,250))]
    return P
def selfact():
    P=[("s b","M340 680 h20 M350 680 v-60"),("s","M120 660 h500"),("s b",star(350,230,1.2)),("s","M350 260 v100"),
       ("s b","M180 620 l170 -260 l170 260 z"),("s b",circ(350,420,24)),("s","M350 444 v50 M350 470 l-26 20 M350 470 l26 20 M350 494 l-18 34 M350 494 l18 34")]
    return P
def esteem():
    P=kid(170,450,"h")
    P+=[("s b",_sq(340,540,70,130)),("s b","M310 540 h130 l-20 -40 h-90 z"),("s b",star(375,420,0.9)),
        ("s b",_person(520,360,0.7)+" "+_person(580,380,0.7)),("s b","M470 520 l12 -26 l12 26 M520 520 l12 -26 l12 26 M570 520 l12 -26 l12 26"),("s b",_heart(390,480,0.5))]
    return P
def belonging():
    P=kid(170,450,"s")
    P+=[("s","M330 560 q-30 -100 40 -120 M500 560 q40 -90 -20 -120"),("s b",_person(440,380,0.9)),("s b",_person(540,400,0.8)),("s b",_person(620,420,0.7)),
        ("s b",_heart(400,300,0.7)),("s","M290 400 q-20 20 0 40")]
    return P
def initiative():
    P=kid(170,450,"h")
    P+=[("s b","M330 640 h280"),("s b",circ(400,590,32)),("s b",_sq(450,560,60,60)),("s b","M540 590 l-30 -50 l60 0 z"),
        ("s b",_bulb(420,420,26)),("s","M470 450 q60 -70 130 -30 M594 420 l-8 -22 M594 420 l-26 -2"),("s b","M300 520 q10 -50 40 -50")]
    return P
def autonomy():
    P=kid(190,450,"h")
    P+=[("s b",_sq(340,420,150,200)),("s","M340 420 l75 -60 l75 60"),("s b","M380 480 h70 M380 530 h70"),("s b","M560 380 v240 M560 380 l-30 40 M560 380 l30 40"),
        ("s b","M270 500 l60 -50 M270 520 l60 -10")]
    return P
def debate():
    P=kid(130,470,"o")+kid(560,470,"o")
    P+=[("s b",_sq(250,320,70,80)),("s","M262 345 h46 M262 365 h46"),("s b",_sq(400,320,70,80)),("s","M412 345 h46 M412 365 h46"),
        ("s b","M330 520 h90 M360 520 v80 h30 v-80"),("s","M315 400 l-26 -30 M405 400 l26 -30")]
    return P
def roleplay():
    P=kid(170,450,"h")
    P+=[("s b",_person(400,400,1.1)),("s","M360 330 l-8 -48 l30 -14 l28 -24 l28 24 l30 14 l-8 48 z"),("s b",_person(540,420,0.9)),("s","M505 345 q30 -30 70 0 M500 330 h80"),
        ("s b","M320 660 h340"),("s b","M330 660 v-40 M650 660 v-40")]
    return P
def readiness():
    P=[("s b",_sq(150,600,300,50)),("s","M150 600 v50")]
    P+=[("s b",_sq(190,520,220,80)),("s b",_sq(230,440,140,80)),("s b",_sq(270,370,60,70))]
    P+=[("s","M400 380 q50 -30 100 0"),("s b","M470 350 l40 20 l-40 20 z"),("s b",_arrow(510,520,600,470)),("s b","M520 600 h100 M520 640 h100")]
    return P
SC12={k:v for k,v in dict(active_listening=active_listening,asyncl=asyncl,median=median,mode=mode,criterion=criterion,gamebased=gamebased,
 casestudy=casestudy,reflection=reflection,stations=stations,advorg=advorg,spaced=spaced,recognition=recognition,practice_law=practice_law,
 selfact=selfact,esteem=esteem,belonging=belonging,initiative=initiative,autonomy=autonomy,debate=debate,roleplay=roleplay,readiness=readiness).items()}
