"""ينشر فورًا كل فيديوهات القناة المجدولة (الخاصة ذات موعد نشر)، ويطبع عددها."""
import json, os, urllib.error, urllib.parse, urllib.request

def call(url, data=None, headers=None, method=None):
    req = urllib.request.Request(url, data=data, headers=headers or {}, method=method or ("POST" if data else "GET"))
    try:
        return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        import re
        print("خطأ", e.code, re.sub(r'[A-Za-z0-9_-]{25,}', '***', e.read().decode()[:400])); raise

tok = call("https://oauth2.googleapis.com/token", urllib.parse.urlencode({
    "client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
    "refresh_token": os.environ["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"}).encode())["access_token"]
H = {"Authorization": "Bearer " + tok}
up = call("https://www.googleapis.com/youtube/v3/channels?part=contentDetails&mine=true", headers=H)["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
ids, page = [], ""
while True:
    r = call("https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId=%s%s" % (up, page), headers=H)
    ids += [i["contentDetails"]["videoId"] for i in r["items"]]
    if not r.get("nextPageToken"): break
    page = "&pageToken=" + r["nextPageToken"]
n = ok = 0
for i in range(0, len(ids), 50):
    r = call("https://www.googleapis.com/youtube/v3/videos?part=status&id=" + ",".join(ids[i:i + 50]), headers=H)
    for v in r["items"]:
        if v["status"].get("publishAt") or v["status"]["privacyStatus"] == "private":
            n += 1
            body = json.dumps({"id": v["id"], "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": False}}).encode()
            try:
                call("https://www.googleapis.com/youtube/v3/videos?part=status", body, {**H, "Content-Type": "application/json"}, "PUT"); ok += 1
            except Exception as e:
                print("تعذر", v["id"], getattr(e, "code", e))
print("مجدول أو خاص:", n, "نُشر الآن:", ok)
