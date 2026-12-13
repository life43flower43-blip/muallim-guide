import json,sys
sys.path.insert(0,'.')
from specs14 import S14 as S
for s in S:
    o=s["opts"]
    h2=s["vstem"]+" "+"؟ ".join(o[:-1])+"؟ أم "+o[-1]+"؟"
    L=[["h1",s["sit"]],["h2",h2],["h3","اكتب إجابتك في التعليقات، ثم تابع الحل."],
       ["h4","الإجابة الصحيحة: "+o[s["ok"]]+". "+s["why"]],
       ["h5",s["wrong"][0]+" "+s["wrong"][1]],["h6",s["wrong"][2]],["h7",s["rem"]],
       ["h8","تابعنا ليصلك سؤال جديد كل يوم، وتدرّب على آلاف الأسئلة مع الشرح في تربوي."]]
    json.dump(L,open("../voice/lines-%s.json"%s["id"],"w"),ensure_ascii=False,indent=1)
    print(s["id"],sum(len(t) for _,t in L))
