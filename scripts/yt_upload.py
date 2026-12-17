"""رفع فيديو إلى يوتيوب (علني افتراضيًا في الرفع التلقائي). الأسرار من متغيرات البيئة."""
import json, os, sys, urllib.parse, urllib.request

def post(url, data, headers=None, raw=False):
    body = data if raw else urllib.parse.urlencode(data).encode()
    req = urllib.request.Request(url, data=body, headers=headers or {}, method="POST")
    return urllib.request.urlopen(req)

tok = json.load(post("https://oauth2.googleapis.com/token", {
    "client_id": os.environ["YT_CLIENT_ID"],
    "client_secret": os.environ["YT_CLIENT_SECRET"],
    "refresh_token": os.environ["YT_REFRESH_TOKEN"],
    "grant_type": "refresh_token"}))["access_token"]

if sys.argv[1] == "check":
    print("الرمز يعمل")
    sys.exit(0)
path, title, desc = sys.argv[1], sys.argv[2], sys.argv[3]
privacy = os.environ.get("PRIVACY", "private")
meta = {"snippet": {"title": title[:100], "description": desc,
                    "categoryId": "27", "defaultLanguage": "ar"},
        "status": {"privacyStatus": privacy, "selfDeclaredMadeForKids": False}}
if os.environ.get("PUBLISH_AT"):
    meta["status"]["privacyStatus"] = "private"
    meta["status"]["publishAt"] = os.environ["PUBLISH_AT"]
data = open(path, "rb").read()
r = post("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
         json.dumps(meta).encode(),
         {"Authorization": "Bearer " + tok, "Content-Type": "application/json; charset=UTF-8",
          "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(len(data))}, raw=True)
up = r.headers["Location"]
req = urllib.request.Request(up, data=data, method="PUT",
                             headers={"Content-Type": "video/mp4", "Content-Length": str(len(data))})
res = json.load(urllib.request.urlopen(req))
print("تم الرفع، المعرّف:", res["id"], "الحالة:", privacy)
import urllib.error
H = {"Authorization": "Bearer " + tok}
thumb = os.environ.get("THUMB", "")
if thumb and os.path.exists(thumb):
    try:
        urllib.request.urlopen(urllib.request.Request(
            "https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=" + res["id"],
            data=open(thumb, "rb").read(), headers={**H, "Content-Type": "image/jpeg"}, method="POST"))
        print("الصورة المصغرة: تم")
    except urllib.error.HTTPError as e:
        print("الصورة المصغرة: تعذر", e.code)
axis = os.environ.get("AXIS", "")
if axis:
    try:
        pls = json.loads(os.environ.get("PLAYLISTS") or "{}")
        if axis not in pls:
            body = {"snippet": {"title": axis + " | الرخصة المهنية", "defaultLanguage": "ar"}, "status": {"privacyStatus": "public"}}
            pr = json.load(urllib.request.urlopen(urllib.request.Request(
                "https://www.googleapis.com/youtube/v3/playlists?part=snippet,status", data=json.dumps(body).encode(),
                headers={**H, "Content-Type": "application/json"}, method="POST")))
            pls[axis] = pr["id"]; print("قائمة جديدة: %s = %s" % (axis, pr["id"]))
        item = {"snippet": {"playlistId": pls[axis], "resourceId": {"kind": "youtube#video", "videoId": res["id"]}}}
        urllib.request.urlopen(urllib.request.Request(
            "https://www.googleapis.com/youtube/v3/playlistItems?part=snippet", data=json.dumps(item).encode(),
            headers={**H, "Content-Type": "application/json"}, method="POST"))
        print("أُضيف إلى قائمة:", axis)
    except urllib.error.HTTPError as e:
        print("قوائم التشغيل: تعذر", e.code, e.read()[:200])
