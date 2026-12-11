from scenes import circ, kid, star
def _sq(x,y,w,h): return f"M{x} {y} h{w} v{h} h{-w} z"
def _tick(x,y,k=1): return f"M{x} {y} l{14*k:.0f} {16*k:.0f} l{30*k:.0f} {-36*k:.0f}"
def _bulb(x,y,r=22): return circ(x,y,r)+f" M{x-10} {y+r+6} h20 M{x-8} {y+r+14} h16 M{x} {y-r-12} v-8 M{x-r-10} {y} h-8 M{x+r+10} {y} h8"
def _person(x,y,k=1.0):
    r=int(20*k); return circ(x,y,r)+f" M{x-int(26*k)} {y+int(80*k)} v-{int(30*k)} q0 -{int(26*k)} {int(26*k)} -{int(26*k)} q{int(26*k)} 0 {int(26*k)} {int(26*k)} v{int(30*k)} z"
def _heart(x,y,k=1.0): return f"M{x} {y+20*k:.0f} q-{34*k:.0f} -{26*k:.0f} -{20*k:.0f} -{46*k:.0f} q{20*k:.0f} -{16*k:.0f} {20*k:.0f} {4*k:.0f} q0 -{20*k:.0f} {20*k:.0f} -{4*k:.0f} q{14*k:.0f} {20*k:.0f} -{20*k:.0f} {42*k:.0f} z"
def intrapersonal():
    P=kid(170,460,"h"); P+=[("s",circ(440,380,100)),("s","M205 520 q20 -10 30 -34 M240 500 q10 -6 14 -14"),("s b",_person(440,350,1.0)),("s b",star(520,330,0.5)),("s b",star(360,330,0.5)),("s","M380 470 q60 20 120 0")]
    return P
def easyq():
    P=[("s",_sq(130,260,360,420)),("s","M160 300 h180")]
    for i in range(9): P.append(("s b",_tick(170+(i%3)*110,380+(i//3)*90 -0)))
    P+=[("s b","M520 300 v300 M520 600 l-18 -30 M520 600 l18 -30")]
    return P
def blueprint():
    P=[("s",_sq(110,280,430,340)),("s b","M110 360 h430 M255 280 v340 M398 280 v340 M110 440 h430 M110 520 h430")]
    P+=[("s b","M150 310 h70 M290 310 h70 M430 310 h70")]
    for r in (0,1,2):
        for c in (0,1,2):
            if (r+c)%2==0: P.append(("s b",circ(182+c*143,400+r*80 if r==0 else 480+(r-1)*80,12)))
    return P
def feedback():
    P=[("s",_sq(150,280,330,400)),("s b","M180 340 h200 M180 390 h250 M180 440 h180 M180 490 h230"),("s b","M400 340 l14 16 l28 -34"),("s b","M440 470 q14 -24 28 0 q14 24 28 0"),
       ("s b","M470 560 l90 -90 l26 26 l-90 90 l-36 10 z M560 470 l26 26")]
    return P
def extrinsic():
    P=kid(190,440,"h"); P+=[("s b",_sq(400,500,150,120)),("s b","M475 500 v120 M400 540 h150 M475 500 q-40 -50 -10 -50 q30 0 10 50 M475 500 q40 -50 10 -50 q-30 0 -10 50"),("s",_sq(300,600,70,50)+" M335 600 v50"),("s","M350 380 q-30 -30 0 -60")]
    return P
def scaffold():
    P=[("s b","M330 300 v380 M450 300 v380 M570 300 v380 M330 400 h240 M330 500 h240 M330 600 h240 M330 680 h240 M330 300 h240"),("s","M330 400 l120 100 M450 400 l-120 100 M450 500 l120 100 M570 500 l-120 100")]
    P+=kid(160,440,"h",28); P+=[("s","M230 480 h90 M310 470 l14 10 l-14 10")]
    return P
def adhd():
    P=kid(330,450,"o"); P+=[("s","M230 380 q-30 -10 -60 10 M230 430 q-40 0 -70 20 M430 380 q30 -10 60 10 M430 440 q40 0 70 20 M300 300 l-20 -30 M360 300 l20 -30 M330 290 v-40"),("s b","M130 640 l30 -40 l30 40 l30 -40 l30 40 M440 640 l30 -40 l30 40 l30 -40 l30 40")]
    return P
def distractors():
    P=[("s",_sq(120,270,440,70)),("s","M160 305 h200")]
    for i in range(4):
        y=380+i*75
        P+=[("s",circ(170,y+25,24)),("s",_sq(220,y,340,50))]
    P+=[("s b",_tick(150,625)),("s","M205 480 l30 30 M235 480 l-30 30 M205 405 l30 30 M235 405 l-30 30")]
    return P
def objectivity():
    P=[("s b",_person(200,380,1.1)),("s b",_person(480,380,1.1)),("s",_sq(290,540,100,120)),("s b","M310 580 h60 M310 610 h60"),("s b","M300 470 h80 M300 490 h80"),("s b","M210 560 q40 -50 80 -20 M470 560 q-40 -50 -80 -20")]
    return P
def iep():
    P=[("s",_sq(130,270,330,420)),("s b","M200 330 h220 M200 380 h160"),("s b",circ(230,470,26)+" M180 560 q50 -60 100 0 M310 450 h110 M310 500 h110 M310 550 h80"),("s b",_tick(330,610)),("s b","M500 330 q40 -20 40 40 v100 l-30 -30 l-30 30 v-100 q0 -60 20 -40")]
    return P
def intermittent():
    P=[("s","M80 560 H620")]
    for i in range(5):
        x=90+i*105
        P.append(("s b",_sq(x,600,70,60)))
    P+=[("s b",star(125,540,0.6)),("s b",star(335,540,0.6)),("s b",star(545,540,0.6))]
    P+=kid(210,380,"h",30)
    return P
def validity():
    P=[("s b",circ(340,470,170)),("s",circ(340,470,110)),("s b",circ(340,470,50)),("s b","M520 300 L350 460 M520 300 l-10 40 M520 300 l-40 12"),("s b",_tick(560,640,0.8))]
    return P
def learndis():
    P=kid(170,450,"s"); P+=[("s",_sq(340,420,230,160)+" M455 420 v160"),("s b","M360 460 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 M360 510 q10 -14 20 0 q10 14 20 0 M480 470 l16 20 l-16 20 M520 470 l-16 20 l16 20")]
    return P
def shaping():
    P=[("s b","M110 660 h110 v-80 h110 v-80 h110 v-80 h110 v-80 M110 660 H620"),("s b",star(500,330,0.9)),("s b",star(390,430,0.5)),("s b",star(280,510,0.5)),("s b",star(170,590,0.5))]
    P+=kid(150,360,"h",24)[:1]
    return P
def peer():
    P=kid(140,450,"h",28); P+=kid(520,450,"h",28)
    P+=[("s b",_sq(270,420,60,80)),("s b",_sq(350,420,60,80)),("s b","M285 450 h30 M285 470 h30 M365 450 h30 M365 470 h30"),("s","M260 560 q80 40 160 0 M410 560 l-14 -14 M410 560 l-18 8 M260 560 l14 -14 M260 560 l18 8")]
    return P
def brainstorm():
    P=kid(330,520,"h"); P+=[("s b",_bulb(180,360)),("s b",_bulb(330,300)),("s b",_bulb(480,360)),("s b",_bulb(130,520,16)),("s b",_bulb(530,520,16))]
    return P
def generalize():
    P=kid(160,460,"o"); P+=[("s b","M330 540 q-10 -90 40 -70 q40 -50 30 70 z M345 450 q-10 -60 6 -64 M380 450 q14 -60 4 -62"),("s b",circ(480,470,34)),("s b","M540 560 q30 -40 60 0 v60 h-60 z"),("s","M250 500 h50 M290 490 l14 10 l-14 10")]
    return P
def selfassess():
    P=kid(170,450,"h"); P+=[("s",_sq(340,300,230,320)),("s b","M370 350 h120 M370 400 h160 M370 450 h100"),("s b",_tick(490,560)),("s b","M250 380 q60 -90 90 -50 M340 330 l-24 -4 M340 330 l-8 22")]
    return P
def democratic():
    P=[("s b",circ(340,520,80))]
    for x,y in ((340,360),(180,520),(500,520),(340,690)): P.append(("s b",_person(x,y-20,0.6)[:0] or circ(x,y,22)))
    P+=[("s","M370 340 h60 v-40 h-90 z"),("s","M120 480 h60 v-40 h-90 z"),("s b","M540 460 h60 v-40 h-90 z")]
    return P
def deepenc():
    P=[("s b",circ(340,400,110)+" M280 400 q20 -40 40 0 q20 40 40 0 q20 -40 40 0"),("s b",_sq(120,600,110,60)),("s b",_sq(290,600,110,60)),("s b",_sq(460,600,110,60)),("s","M290 480 L175 600 M340 510 V600 M390 480 L515 600")]
    return P
def flipped():
    P=[("s b","M110 560 l90 -110 l90 110 v110 h-180 z M170 670 v-60 h60 v60"),("s b",_sq(430,520,160,110)+" M400 650 h220"),("s b","M270 470 q70 -90 160 -40 M430 430 l-26 -2 M430 430 l-10 22"),("s b","M450 400 h120 l-60 -50 z M510 350 v-40 h40 l-10 14 l10 14 h-40")]
    return P
def preventive():
    P=[("s b","M340 280 l140 40 v150 q0 100 -140 160 q-140 -60 -140 -160 v-150 z"),("s b",_tick(290,440,1.6)),("s","M130 680 h430 M160 680 v-80 M230 680 v-80 M300 680 v-80 M370 680 v-80 M440 680 v-80 M510 680 v-80 M130 620 h430")]
    return P
def interference():
    P=[("s b",circ(250,470,120)),("s b",circ(430,470,120)),("s","M300 400 q40 -30 80 0 M300 470 q40 30 80 0 M310 540 q30 -26 60 0"),("s b","M130 290 l-20 -20 M550 290 l20 -20 M340 300 v-40")]
    return P
def project():
    P=[("s","M60 664 H620")]
    for i,x in enumerate((150,260,370,480)):
        P+=[("s b",f"M{x} 664 v-{100+i*20}"),("s b",circ(x,560-i*20,30)),("s","M"+str(x)+" 620 q-30 -10 -34 -40")]
    P+=[("s b",_sq(120,300,200,130)+" M150 340 h140 M150 380 h100"),("s b","M480 300 l60 60 M470 380 l-10 -36 q40 -20 40 20")]
    return P
def trust():
    P=[("s b","M150 560 q190 120 380 0 M150 560 h380 M180 560 v-60 M500 560 v-60"),("s b",circ(340,520,40)),("s b",_heart(340,350,1.8)),("s b","M120 680 q40 -50 90 -10 M560 680 q-40 -50 -90 -10")]
    return P
def identity():
    P=kid(170,470,"o"); P+=[("s",circ(470,390,110)),("s b","M470 330 a20 20 0 1 0 0.1 0 M410 450 q60 -60 120 0"),("s b","M300 360 q10 -40 40 -50 M330 330 l12 -22 l16 14"),("s b","M300 440 h60 M330 470 h-50"),("s","M420 590 h110")]
    return P
def behavioral():
    P=[("s",_sq(130,270,420,400)),("s b","M170 330 h300 M170 420 h300 M170 510 h300 M170 600 h300"),("s b",_tick(500,300)),("s b",_tick(500,390)),("s","M500 480 l24 24 M524 480 l-24 24 M500 570 l24 24 M524 570 l-24 24")]
    return P
SC10={'intrapersonal':intrapersonal,'easyq':easyq,'blueprint':blueprint,'feedback':feedback,'extrinsic':extrinsic,'scaffold':scaffold,'adhd':adhd,'distractors':distractors,'objectivity':objectivity,'iep':iep,'intermittent':intermittent,'validity':validity,'learndis':learndis,'shaping':shaping,'peer':peer,'brainstorm':brainstorm,'generalize':generalize,'selfassess':selfassess,'democratic':democratic,'deepenc':deepenc,'flipped':flipped,'preventive':preventive,'interference':interference,'project':project,'trust':trust,'identity':identity,'behavioral':behavioral}
