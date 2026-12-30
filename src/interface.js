/** @param {Element} container @param {string} selector @param {(s:string)=>string} t */
export function listTools(container, selector, t) {
  const rows = Array.from(container.querySelectorAll(selector));
  const controls = document.createElement("div");
  const find = document.createElement("input"),
    order = document.createElement("select"),
    status = document.createElement("small");
  controls.className = "grid";
  find.type = "search";
  find.placeholder = t("بحث داخل القائمة|Search list|Rechercher");
  find.setAttribute("aria-label", find.placeholder);
  order.setAttribute("aria-label", t("ترتيب|Order|Trier"));
  for (let name of [
    "الترتيب الأصلي|Original order|Ordre initial",
    "تصاعدي|Ascending|Croissant",
    "تنازلي|Descending|Décroissant",
  ])
    order.add(new Option(t(name)));
  status.role = "status";
  controls.append(find, order, status);
  if (rows.length) rows[0].before(controls);
  else container.append(controls);
  const describe = (node) =>
    node.textContent.trim() +
    " " +
    Array.from(node.querySelectorAll("select,input"))
      .map((x) => x.value)
      .join(" ");
  function update() {
    let count = 0;
    const list = rows.slice();
    if (order.selectedIndex)
      list.sort(
        (a, b) =>
          describe(a).localeCompare(describe(b), undefined, { numeric: true }) *
          (order.selectedIndex === 1 ? 1 : -1),
      );
    for (let node of list.reverse()) {
      controls.after(node);
      node.toggleAttribute(
        "hidden",
        !describe(node)
          .toLocaleLowerCase()
          .includes(find.value.trim().toLocaleLowerCase()),
      );
      if (!node.hasAttribute("hidden")) count++;
    }
    status.textContent = count
      ? count + " / " + rows.length
      : t(
          "لا نتائج. أضف سجلاً أو غيّر البحث|No matches. Add a record or change search|Aucun résultat. Ajoutez une entrée ou modifiez la recherche",
        );
  }
  find.oninput = order.onchange = update;
  update();
}
