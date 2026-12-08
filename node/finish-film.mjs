// Wiz API: finish a film from clips and wait for the result. Node 18+, no dependencies.
// Usage: WIZ_API_KEY=wiz_live_... node finish-film.mjs https://example.com/a.mp4 https://example.com/b.mp4
const BASE = "https://www.wizstudios.ai/api/v1";
const headers = { Authorization: `Bearer ${process.env.WIZ_API_KEY}`, "Content-Type": "application/json" };

async function wiz(path, body) {
  const res = await fetch(BASE + path, { method: body ? "POST" : "GET", headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json();
  if (!res.ok) throw new Error(`${data.error?.code}: ${data.error?.message}`);
  return data;
}

const clips = process.argv.slice(2).map((url) => ({ url }));
let call = await wiz("/finishing/films", { clips, look: "cinematic", sound: "enhanced", max_credits: 20 });
console.log("Started", call.id);
while (call.status === "queued" || call.status === "running") {
  await new Promise((r) => setTimeout(r, 5000));
  call = await wiz(`/calls/${call.id}`);
}
if (call.status === "failed") throw new Error(call.error);
console.log(`Done for ${call.credits} credits:`, call.result.video_url);
console.log(call.result.steps);
