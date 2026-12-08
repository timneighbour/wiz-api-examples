#!/usr/bin/env bash
# Wiz API with curl. Set WIZ_API_KEY first: export WIZ_API_KEY=wiz_live_...
set -euo pipefail
BASE=https://www.wizstudios.ai/api/v1
AUTH="Authorization: Bearer $WIZ_API_KEY"

# Your credits and the prices
curl -s "$BASE/account" -H "$AUTH"; echo

# 1. Film Finishing: two clips, a soundtrack, cinematic picture and enhanced sound
curl -s "$BASE/finishing/films" -H "$AUTH" -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-first-film" \
  -d '{
    "clips": [
      { "url": "https://example.com/shot-1.mp4" },
      { "url": "https://example.com/shot-2.mp4", "start": 0.5 }
    ],
    "audio": "soundtrack",
    "soundtrack_url": "https://example.com/song.mp3",
    "look": "cinematic",
    "sound": "enhanced",
    "resolution": "1080p",
    "max_credits": 20
  }'; echo

# 2. Music Analysis with voices
curl -s "$BASE/music/analyses" -H "$AUTH" -H "Content-Type: application/json" \
  -d '{ "audio_url": "https://example.com/song.mp3", "voices": true }'; echo

# 3. Consistent Cast: a character, then a scene with it
curl -s "$BASE/cast/characters" -H "$AUTH" -H "Content-Type: application/json" \
  -d '{ "name": "Pip", "description": "a fox cub with a white patch over one eye and a teal scarf",
        "image_url": "https://example.com/pip.png", "style": "3D animated film", "rights_confirmed": true }'; echo
# ...when that call has succeeded, use its result.id (chr_...):
# curl -s "$BASE/cast/scenes" -H "$AUTH" -H "Content-Type: application/json" \
#   -d '{ "characters": ["chr_..."], "description": "Pip sits by a campfire under the stars" }'

# Check a call
# curl -s "$BASE/calls/job_..." -H "$AUTH"
