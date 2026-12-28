"""ينشر أول فيديو خاص من المعرّفات المعطاة ويتوقف. السطر الأخير من مخرجاته JSON:
{"published": المعرّف أو null, "seen": {المعرّف: public|published|missing}}"""
import json, os, re, sys, urllib.error, urllib.parse, urllib.request

def call(url, data=None, headers=None, method=None):
    try:
        return json.load(urllib.request.urlopen(urllib.request.Request(url, data=data, headers=headers or {}, method=method)))
    except urllib.error.HTTPError as e:
        sys.exit("خطأ يوتيوب %s %s" % (e.code, re.sub(r"[A-Za-z0-9_-]{25,}", "***", e.read().decode()[:300])))

API = "https://www.googleapis.com/youtube/v3/videos?part=status"
KEEP = ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids", "containsSyntheticMedia")

def main(ids):
    tok = call("https://oauth2.googleapis.com/token", urllib.parse.urlencode({
        "client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
        "refresh_token": os.environ["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"}).encode())["access_token"]
    H = {"Authorization": "Bearer " + tok}
    status = {v["id"]: v["status"] for v in call(API + "&id=" + ",".join(ids[:50]), headers=H)["items"]}
    seen, published = {}, None
    for i in ids[:50]:
        st = status.get(i)
        if st is None: seen[i] = "missing"
        elif st["privacyStatus"] == "public": seen[i] = "public"
        elif published is None:
            body = {"id": i, "status": {**{k: st[k] for k in KEEP if k in st}, "privacyStatus": "public"}}
            out = call(API, json.dumps(body).encode(), {**H, "Content-Type": "application/json"}, "PUT")
            if out["status"]["privacyStatus"] != "public": sys.exit("لم يقبل يوتيوب النشر العلني")
            seen[i] = "published"; published = i
    print("نُشر:", published)
    print(json.dumps({"published": published, "seen": seen}))

if __name__ == "__main__":
    main(sys.argv[1:])
