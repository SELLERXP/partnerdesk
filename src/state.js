function valid(x) {
  try {
    return new URL(x).protocol === "https:";
  } catch {
    return false;
  }
}
function date(d = 0) {
  let x = new Date();
  x.setDate(x.getDate() + d);
  return new Date(+x - x.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
const blank = () => ({
    leads: [],
    logs: [],
    tasks: [],
    notes: {},
    start: date(),
  }),
  key = "pdStudio4";
function clean(arr) {
  if (!Array.isArray(arr) || !arr.length) throw Error();
  return arr.map((x) => {
    if (!x || typeof x !== "object" || Array.isArray(x)) throw Error();
    let v = { ...blank(), ...x };
    if (
      v.run &&
      (!Array.isArray(v.run.posts) ||
        v.run.posts.length !== 13 ||
        v.run.posts.some((p) => typeof p.text !== "string"))
    )
      throw Error();
    if (
      v.links != null &&
      (!Array.isArray(v.links) ||
        !v.links.every((x) => typeof x === "string" && valid(x)))
    )
      throw Error();
    if (v.start && typeof v.start !== "string") throw Error();
    if (
      (v.network != null && typeof v.network !== "string") ||
      (v.currency != null && typeof v.currency !== "string")
    )
      throw Error();
    if (
      ![v.leads, v.logs, v.tasks].every(Array.isArray) ||
      !v.notes ||
      typeof v.notes !== "object" ||
      !v.leads.every(
        (l) =>
          valid(l.url) &&
          (l.history == null ||
            (Array.isArray(l.history) &&
              l.history.every((h) => h && typeof h.note === "string"))) &&
          typeof l.need === "string" &&
          typeof l.day === "string" &&
          [0, 1, 2, 3].includes(l.stage),
      ) ||
      !v.logs.every(
        (r) =>
          typeof r.day === "string" &&
          (r.expense == null ||
            (Number.isFinite(r.expense) && r.expense >= 0)) &&
          typeof r.channel === "string" &&
          ["clicks", "sales", "pending", "approved", "paid"].every(
            (k) => Number.isFinite(r[k]) && r[k] >= 0,
          ),
      )
    )
      throw Error();
    return v;
  });
}
const signals = [
  /budget|\$|€|£|afford/i,
  /recommend|looking for|need/i,
  /switch|instead|alternative/i,
  /today|this week|urgent|asap/i,
  /buy|purchase|subscribe|pay/i,
];
function score(s) {
  return signals.reduce((n, r) => n + 20 * +r.test(s), 0);
}

export { valid, date, blank, key, clean, score };
