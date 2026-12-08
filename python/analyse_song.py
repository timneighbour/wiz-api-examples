"""Wiz API: analyse a song (rhythm and voices). Python 3.8+, standard library only.

Usage: WIZ_API_KEY=wiz_live_... python analyse_song.py https://example.com/song.mp3
"""
import json, os, sys, time, urllib.request

BASE = "https://www.wizstudios.ai/api/v1"
HEADERS = {"Authorization": f"Bearer {os.environ['WIZ_API_KEY']}", "Content-Type": "application/json"}

def wiz(path, body=None):
    req = urllib.request.Request(BASE + path, data=json.dumps(body).encode() if body else None, headers=HEADERS, method="POST" if body else "GET")
    with urllib.request.urlopen(req) as res:
        return json.load(res)

call = wiz("/music/analyses", {"audio_url": sys.argv[1], "voices": True, "max_credits": 50})
while call["status"] in ("queued", "running"):
    time.sleep(5)
    call = wiz(f"/calls/{call['id']}")
if call["status"] == "failed":
    sys.exit(call["error"])
r = call["result"]
print(f"{r['rhythm']['bpm']} BPM, {len(r['rhythm']['bars'])} bars, {call['credits']} credits")
for v in r.get("voices", []):
    print(f"{v['id']} ({v['gender']}): {len(v['lines'])} lines")
    for line in v["lines"][:3]:
        print(f"  {line['start']:.1f}-{line['end']:.1f}s  {line['words']}")
