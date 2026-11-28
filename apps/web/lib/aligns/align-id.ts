import crypto from "node:crypto";

/**
 * Compute an 11-char URL-safe base64 ID from normalizedUrl.
 * - Uses first 8 bytes (64 bits) of SHA-256 hash
 * - Encodes in base64, then makes it URL-safe and strips padding.
 */
export function alignIdFromNormalizedUrl(normalizedUrl: string): string {
  const hash = crypto.createHash("sha256").update(normalizedUrl).digest();
  const first8 = hash.subarray(0, 8);
  const b64 = first8.toString("base64");
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
