import { clean, blank } from "./state.js";
const legacy = ["pdStudio3", "partnerdesk1", "partnerdeskOffline1"];
function normalize(arr) {
  const seen = new Set();
  for (let a of arr)
    for (let row of [a, ...a.logs, ...a.leads]) {
      if (typeof row.id !== "string" || !row.id || seen.has(row.id))
        row.id = crypto.randomUUID();
      seen.add(row.id);
    }
  return arr;
}
function migrate(raw) {
  const all = [],
    known = new Set();
  for (let name of legacy) {
    if (raw[name] == null) continue;
    const rows = JSON.parse(raw[name]);
    if (!Array.isArray(rows)) throw Error();
    const group = rows.filter((x) => !known.has(JSON.stringify(x)));
    rows.forEach((x) => known.add(JSON.stringify(x)));
    all.push(...group);
  }
  return normalize(clean(all.length ? all : [blank()]));
}
function unpack(s) {
  const x = JSON.parse(s);
  if (Array.isArray(x)) return normalize(clean(x));
  if (x?.schemaVersion !== 4) throw Error();
  return normalize(clean(x.offers));
}

export { legacy, normalize, migrate, unpack };
