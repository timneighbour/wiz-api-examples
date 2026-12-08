# Wiz API examples

The engines behind [Wiz Studios](https://www.wizstudios.ai), for your own app:

| API | What it does | Price |
|---|---|---|
| **Film Finishing** | Join AI video clips into one film: light held steady in every clip, tone and colour matched at the cuts, seamless joins, matching cuts, optional picture and sound grades. | 24p a minute |
| **Music Analysis** | Tempo, every beat and bar. With `voices`: the vocals on their own, each voice, every sung line with its words and times, and man or woman for each voice. | from 12p a minute |
| **Consistent Cast** | A checked four-view model sheet for each character, saved locations, and scene pictures checked for extra or missing characters, mirrored markings and wrong accessories, with one free redraw. | from £1.44 |

Pay per call from your Wiz Studios credits. No subscription. Every failed call is refunded in full.

- Get a key and read the docs: **https://www.wizstudios.ai/wiz-api**
- OpenAPI 3.1 description: **https://www.wizstudios.ai/api/v1/openapi.json**
- Base address: `https://www.wizstudios.ai/api/v1`

## How it works

1. Send your key as `Authorization: Bearer wiz_live_...`
2. Make a call. It answers straight away (`202`) with the call's `id` and status `queued`.
3. Poll `GET /calls/{id}` until `status` is `succeeded` or `failed`, or pass `webhook_url` and we POST the finished call to you, signed in the `Wiz-Signature` header.

Send an `Idempotency-Key` header and the same request is never charged twice. Send `max_credits` and a call that would cost more is never started.

## Examples

- [curl](curl/examples.sh)
- [Node.js](node/finish-film.mjs) (no dependencies, Node 18+)
- [Python](python/analyse_song.py) (standard library only)
- [Webhook signature check](node/verify-webhook.mjs)

## A finished call

```json
{
  "id": "job_8Qe...",
  "type": "scene",
  "status": "succeeded",
  "credits": 12,
  "refunded": false,
  "result": {
    "image_url": "https://www.wizstudios.ai/wiz-storage/...",
    "check": { "passed": true, "problems": [], "unconfirmed": [], "free_redraw_used": false }
  },
  "error": null
}
```

## Limits

- Film Finishing: up to 40 clips and 10 minutes a film, each clip up to 500 MB, public https addresses.
- Music Analysis: songs up to 10 minutes and 64 MB.
- Consistent Cast: up to 5 characters in a scene, 4 photos a location. Only send pictures you own or have permission for (`rights_confirmed: true`).
- 60 requests a minute per key, 10 calls in progress at once.

Questions: support@wiz-ai.io

MIT licensed examples. The Wiz API itself is a paid service of Wiz Studios.
