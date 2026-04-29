// AES-GCM client-side encryption. Key derived from user id + a per-user passphrase
// stored only in sessionStorage so the server never sees plaintext.

const enc = new TextEncoder();
const dec = new TextDecoder();

async function deriveKey(secret: string, salt: string): Promise<CryptoKey> {
  const baseKey = await crypto.subtle.importKey(
    "raw", enc.encode(secret), "PBKDF2", false, ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: enc.encode(salt), iterations: 150_000, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

const toB64 = (buf: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(buf)));
const fromB64 = (s: string) =>
  Uint8Array.from(atob(s), c => c.charCodeAt(0));

export async function encryptPayload(plaintext: string, secret: string, salt: string) {
  const key = await deriveKey(secret, salt);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv }, key, enc.encode(plaintext)
  );
  return { encrypted_payload: toB64(ciphertext), iv: toB64(iv.buffer) };
}

export async function decryptPayload(
  encrypted_payload: string, ivB64: string, secret: string, salt: string
): Promise<string> {
  const key = await deriveKey(secret, salt);
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: fromB64(ivB64) },
    key,
    fromB64(encrypted_payload)
  );
  return dec.decode(plain);
}

// In-memory + sessionStorage vault key (the user's password used as derivation secret)
const KEY_STORAGE = "vault_key_v1";
export const setVaultSecret = (s: string) => sessionStorage.setItem(KEY_STORAGE, s);
export const getVaultSecret = () => sessionStorage.getItem(KEY_STORAGE);
export const clearVaultSecret = () => sessionStorage.removeItem(KEY_STORAGE);

export function passwordStrength(pwd: string): { score: 0|1|2|3|4; label: string } {
  let s = 0;
  if (pwd.length >= 8) s++;
  if (pwd.length >= 14) s++;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) s++;
  if (/\d/.test(pwd) && /[^A-Za-z0-9]/.test(pwd)) s++;
  const labels = ["Very weak", "Weak", "Fair", "Strong", "Excellent"] as const;
  return { score: Math.min(s, 4) as 0|1|2|3|4, label: labels[Math.min(s, 4)] };
}

export function generatePassword(length = 20) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*-_=+";
  const arr = new Uint32Array(length);
  crypto.getRandomValues(arr);
  return Array.from(arr, n => chars[n % chars.length]).join("");
}
