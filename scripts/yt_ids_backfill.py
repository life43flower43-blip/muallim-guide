"""يملأ معرّفات يوتيوب للفيديوهات المرفوعة سابقًا (بمطابقة العنوان) ويحفظها في ملف ids بفرع yt-state."""
import json, os, urllib.parse, urllib.request

def call(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers=headers or {}, method="POST" if data else "GET")
    return json.load(urllib.request.urlopen(req))

tok = call("https://oauth2.googleapis.com/token", urllib.parse.urlencode({
    "client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
    "refresh_token": os.environ["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"}).encode())["access_token"]
H = {"Authorization": "Bearer " + tok}
ch = call("https://www.googleapis.com/youtube/v3/channels?part=contentDetails&mine=true", headers=H)
up = ch["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
found, page = {}, ""
while True:
    r = call("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=%s%s" % (up, page), headers=H)
    for it in r["items"]:
        found[it["snippet"]["title"].strip()] = it["snippet"]["resourceId"]["videoId"]
    if not r.get("nextPageToken"): break
    page = "&pageToken=" + r["nextPageToken"]
q = json.load(open("yt/queue.json", encoding="utf-8"))
ids = {}
for x in q:
    vid = found.get(x["title"].strip()[:100])
    if vid: ids[str(x["id"])] = {"yt": vid}
# المدة وتاريخ النشر من الواجهة
keys = list(ids.items())
for i in range(0, len(keys), 50):
    chunk = keys[i:i + 50]
    r = call("https://www.googleapis.com/youtube/v3/videos?part=contentDetails,snippet&id=" + ",".join(v["yt"] for _, v in chunk), headers=H)
    by = {it["id"]: it for it in r["items"]}
    for k, v in chunk:
        it = by.get(v["yt"])
        if it:
            v["d"] = it["contentDetails"]["duration"]; v["date"] = it["snippet"]["publishedAt"][:10]
print(json.dumps(ids, ensure_ascii=False))
