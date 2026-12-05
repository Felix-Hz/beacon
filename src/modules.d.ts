// Imported `with { type: "text" }`, so the bundle holds the source as a string.
declare module "*/client/beacon.js" {
  const source: string;
  export default source;
}

interface Env {
  /** HMAC key for pageview tokens, a Worker secret. Unset skips the token check. */
  TOKEN_KEY?: string;
}
