from scenes import circ, kid, star
from scenes10 import _sq, _tick, _bulb, _heart
def _arrow(x1,y1,x2,y2):
    import math
    a=math.atan2(y2-y1,x2-x1); L=18
    return f"M{x1} {y1} L{x2} {y2} M{x2} {y2} l{-L*math.cos(a-0.5):.0f} {-L*math.sin(a-0.5):.0f} M{x2} {y2} l{-L*math.cos(a+0.5):.0f} {-L*math.sin(a+0.5):.0f}"
def praise_effort():
    P=kid(170,450,"h")
    P+=[("s b","M330 660 h90 v-60 h90 v-60 h90 v-60 h-270 z"),("s b","M510 480 v-70 l50 20 l-50 20"),("s b",star(300,420,0.6)),("s b",star(380,360,0.6)),("s","M250 500 q40 -40 80 -10")]
    return P
def fixedmind():
    P=kid(170,450,"s")
    P+=[("s",circ(470,360,80)),("s b",_sq(440,340,60,50)),("s b","M452 340 v-18 a18 18 0 0 1 36 0 v18"),("s","M470 360 v14"),("s b","M330 620 h280"),("s","M600 610 l12 10 l-12 10"),("s","M330 600 q-6 0 -6 20")]
    return P
def growthmind():
    P=kid(170,450,"h")
    P+=[("s b","M400 680 h160 l-14 -70 h-132 z"),("s b","M480 610 v-150"),("s b","M480 520 q-70 -20 -80 -80 q70 0 80 80"),("s b","M480 470 q70 -20 80 -80 q-70 0 -80 80"),("s b","M480 400 q-30 -30 0 -60 q30 30 0 60"),("s","M600 620 v-120 M600 500 l-14 24 M600 500 l14 24")]
    return P
def convergent():
    P=[("s b",circ(500,450,30)),("s b",circ(500,450,70)),("s b",circ(500,450,110))]
    for y in (260,350,450,550,640): P.append(("s b",_arrow(130,y,440,450)))
    P+=[("s b",_sq(110,230,60,60)),("s b","M125 260 h30 M140 245 v30")]
    return P
def episodic():
    P=kid(170,450,"h")
    P+=[("s b",_sq(330,280,230,200)),("s b","M330 340 h230"),("s b","M370 270 v26 M520 270 v26"),("s","M360 380 h60 M360 420 h110"),
        ("s b",circ(500,420,22)),("s b","M500 442 l-18 -40 q18 -30 36 0 z"),("s b",_sq(340,560,200,70)),("s","M360 560 v70 M420 560 v70 M480 560 v70"),("s b",circ(370,650,16)+" "+circ(510,650,16))]
    return P
def working():
    P=kid(170,450,"n")
    P+=[("s","M240 400 q50 -80 120 -70 q60 -10 90 40 q40 20 20 70 q-30 40 -90 30 q-40 30 -100 -10 q-50 -10 -40 -60 z"),
        ("s b","M300 380 h24 M340 380 h24 M380 380 h24 M300 420 h24 M340 420 h24"),
        ("s b",_sq(380,580,200,100)),("s","M400 610 h140 M400 640 h100"),("s b","M560 540 l-60 70 l-14 28 l28 -14 l60 -70 z")]
    return P
SC11={'praise_effort':praise_effort,'fixedmind':fixedmind,'growthmind':growthmind,'convergent':convergent,'episodic':episodic,'working':working}
