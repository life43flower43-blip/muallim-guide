"""رفع فيديو إلى يوتيوب (خاص افتراضيًا). الأسرار من متغيرات البيئة."""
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
