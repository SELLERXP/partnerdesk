/** @type {IDBDatabase} */
let db;
export async function openVault() {
  const req = indexedDB.open("partnerdesk-v4", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("data");
  await new Promise((ok, fail) => {
    req.onsuccess = ok;
    req.onerror = fail;
  });
  db = req.result;
}
export async function readVault(key) {
  let req = db.transaction("data").objectStore("data").get(key);
  await new Promise((ok, fail) => {
    req.onsuccess = ok;
    req.onerror = fail;
  });
  return req.result;
}
export function commit(data, expected) {
  return new Promise((ok, fail) => {
    const tx = db.transaction("data", "readwrite");
    const store = tx.objectStore("data"),
      req = store.get("current");
    req.onsuccess = () => {
      if (req.result !== expected) {
        tx.abort();
        return;
      }
      if (expected != null && expected !== data.current)
        store.put(expected, "previous");
      for (const [k, v] of Object.entries(data)) store.put(v, k);
    };
    tx.oncomplete = ok;
    tx.onerror = tx.onabort = fail;
  });
}
const encode = (bytes) =>
  btoa(
    Array.from(new Uint8Array(bytes), (n) => String.fromCharCode(n)).join(""),
  );
const decode = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
const text = new TextEncoder();
async function derive(pass, salt) {
  const secret = await crypto.subtle.importKey(
    "raw",
    text.encode(pass),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    secret,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
export async function seal(data, password) {
  if (password.length < 12) throw Error();
  const salt = crypto.getRandomValues(new Uint8Array(16)),
    iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    await derive(password, salt),
    text.encode(data),
  );
  return JSON.stringify({
    format: "pd-aes-v1",
    salt: encode(salt),
    iv: encode(iv),
    cipher: encode(encrypted),
  });
}
export async function unseal(raw, password) {
  const { format, salt, iv, cipher } = JSON.parse(raw);
  if (format !== "pd-aes-v1") throw Error();
  return new TextDecoder().decode(
    await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: decode(iv) },
      await derive(password, decode(salt)),
      decode(cipher),
    ),
  );
}
