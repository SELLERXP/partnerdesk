/** @typedef {{paid:number, clicks:number, sales:number, expense?:number}} Entry */
/** @param {Entry[]} rows */
export function totals(rows) {
  let paid = 0,
    expense = 0,
    sales = 0,
    clicks = 0;
  for (let row of rows) {
    paid += row.paid;
    expense += row.expense ?? 0;
    clicks += row.clicks;
    sales += row.sales;
  }
  return {
    paid,
    expense,
    net: paid - expense,
    roi: expense ? ((paid - expense) * 100) / expense : null,
    clicks,
    conversion: clicks ? (sales * 100) / clicks : null,
  };
}
export function tagged(link, source, medium, campaign) {
  const url = new URL(link);
  if (url.protocol !== "https:" || url.username || url.password) throw Error();
  for (const [name, v] of Object.entries({ source, medium, campaign }))
    if (v) url.searchParams.set("utm_" + name, v);
  return url.href;
}
