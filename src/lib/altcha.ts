import "server-only";
import { randomBytes } from "node:crypto";
import { CappedMap, create, deriveHmacKeySecret, randomInt } from "altcha-lib/frameworks/nextjs";
import { deriveKey } from "altcha-lib/algorithms/pbkdf2";

// Self-hosted proof-of-work captcha: no third-party service, no cookies.
// Route handlers and server actions are bundled separately, so shared state lives on globalThis.
const shared = globalThis as typeof globalThis & { __altcha?: { secret: string; store: CappedMap<string, boolean> } };
shared.__altcha ??= {
  secret: process.env.ALTCHA_HMAC_SECRET || randomBytes(32).toString("hex"),
  // Remembers solved challenges so a solution cannot be reused.
  store: new CappedMap<string, boolean>({ maxSize: 10_000 }),
};
if (!process.env.ALTCHA_HMAC_SECRET && process.env.NODE_ENV === "production" && !shared.__altcha.store.size) {
  console.warn("[Captcha] ALTCHA_HMAC_SECRET fehlt – es wird ein zufälliger Schlüssel pro Serverstart verwendet.");
}
const { secret: hmacSignatureSecret, store } = shared.__altcha;

let instance: Promise<{ altcha: ReturnType<typeof create>; hmacKeySignatureSecret: string }> | undefined;

function getAltcha() {
  instance ??= deriveHmacKeySecret(hmacSignatureSecret).then(hmacKeySignatureSecret => ({
    hmacKeySignatureSecret,
    altcha: create({
      deriveKey,
      hmacSignatureSecret,
      hmacKeySignatureSecret,
      store,
      createChallengeParameters: () => ({
        algorithm: "PBKDF2/SHA-256",
        cost: 2_000,
        counter: randomInt(2_000, 5_000),
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      }),
    }),
  }));
  return instance;
}

export async function createChallengeResponse(request: Request) {
  return (await getAltcha()).altcha.challengeHandler(request);
}

export async function verifyCaptcha(payload: FormDataEntryValue | null) {
  if (typeof payload !== "string" || !payload) return false;
  const { altcha, hmacKeySignatureSecret } = await getAltcha();
  const result = await altcha.verify(payload, deriveKey, hmacSignatureSecret, hmacKeySignatureSecret, store);
  return !result.error && !!result.verification?.verified;
}
