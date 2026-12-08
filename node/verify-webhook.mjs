// Check that a webhook really came from Wiz Studios.
// Wiz-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256 of `${t}.${rawBody}` with your webhook secret (whsec_...)>
import crypto from "node:crypto";

export function verifyWizWebhook(rawBody, signatureHeader, secret, toleranceSeconds = 300) {
  const parts = Object.fromEntries(String(signatureHeader).split(",").map((p) => p.split("=")));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > toleranceSeconds) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex");
  return parts.v1 && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1));
}
