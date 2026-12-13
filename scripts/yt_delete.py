"""حذف فيديو مكرر من القناة بمعرّفه."""
import json, os, sys, urllib.parse, urllib.request, urllib.error
tok = json.load(urllib.request.urlopen(urllib.request.Request("https://oauth2.googleapis.com/token", data=urllib.parse.urlencode({
    "client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
    "refresh_token": os.environ["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"}).encode(), method="POST")))["access_token"]
try:
    urllib.request.urlopen(urllib.request.Request("https://www.googleapis.com/youtube/v3/videos?id=" + sys.argv[1],
        headers={"Authorization": "Bearer " + tok}, method="DELETE"))
    print("حُذف", sys.argv[1])
except urllib.error.HTTPError as e:
    print("تعذر الحذف", e.code, e.read()[:300]); sys.exit(1)
