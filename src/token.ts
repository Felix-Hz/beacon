const WINDOW_MS = 6 * 3_600_000;
const TOKEN_LENGTH = 22;
const encoder = new TextEncoder();
const keys = new Map<string, Promise<CryptoKey>>();

function hmacKey(secret: string): Promise<CryptoKey> {
  let key = keys.get(secret);
  if (!key) {
    key = crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    keys.set(secret, key);
  }
  return key;
}

async function sign(secret: string, ip: string, window: number): Promise<string> {
  const mac = await crypto.subtle.sign("HMAC", await hmacKey(secret), encoder.encode(`${ip}|${window}`));
  const bytes = String.fromCharCode(...new Uint8Array(mac, 0, 16));
  return btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function equal(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.min(a.length, b.length); i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Token for `ip`, valid for the current six-hour window and the one after. */
export function issue(secret: string, ip: string, now = Date.now()): Promise<string> {
  return sign(secret, ip, Math.floor(now / WINDOW_MS));
}

export async function verify(secret: string, ip: string, token: unknown, now = Date.now()): Promise<boolean> {
  if (typeof token !== "string" || token.length !== TOKEN_LENGTH) return false;
  const window = Math.floor(now / WINDOW_MS);
  for (const w of [window, window - 1]) {
    if (equal(await sign(secret, ip, w), token)) return true;
  }
  return false;
}
