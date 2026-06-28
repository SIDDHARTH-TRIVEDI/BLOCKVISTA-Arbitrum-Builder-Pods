/**
 * SHA-256 hashing helpers built on the browser-native Web Crypto API.
 * Used by the Blockchain Simulator to compute real cryptographic hashes
 * — no external library required.
 */

/** Compute the SHA-256 hash of a string and return it as a lowercase hex string. */
export async function sha256(message: string): Promise<string> {
  const data = new TextEncoder().encode(message);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(digest);
  let hex = "";
  for (const b of bytes) {
    hex += b.toString(16).padStart(2, "0");
  }
  return hex;
}

/**
 * Deterministic serialization of a block's contents into the string that
 * gets hashed. Changing ANY field changes the resulting hash — which is the
 * whole point of the immutability demo.
 */
export function serializeBlock(input: {
  index: number;
  data: string;
  previousHash: string;
  nonce: number;
}): string {
  return `${input.index}|${input.data}|${input.previousHash}|${input.nonce}`;
}

/** A hash is "valid" (mined) when it begins with `difficulty` leading zeros. */
export function meetsDifficulty(hash: string, difficulty: number): boolean {
  return hash.startsWith("0".repeat(difficulty));
}
