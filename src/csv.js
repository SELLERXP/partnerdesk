function safeCSV(value) {
  const s = String(value);
  return (
    '"' +
    (/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(s) ? "'" : "") +
    s.replaceAll('"', '""') +
    '"'
  );
}
function parseCSV(raw) {
  const sep = [",", ";", "\t"].sort(
    (a, b) =>
      raw.split("\n")[0].split(b).length - raw.split("\n")[0].split(a).length,
  )[0];
  let rows = [],
    r = [],
    s = "",
    q = false;
  for (let j = 0; j <= raw.length; j++) {
    let c = raw[j] ?? "\n";
    if (c === '"') {
      if (q && raw[j + 1] === '"') {
        s += '"';
        j++;
      } else q = !q;
    } else if (!q && (c === sep || c === "\n")) {
      r.push(s.trim());
      s = "";
      if (c === "\n") {
        if (r.some(Boolean)) rows.push(r);
        r = [];
      }
    } else s += c;
  }
  if (q || rows.length < 2) throw Error();
  return rows;
}

export { safeCSV, parseCSV };
