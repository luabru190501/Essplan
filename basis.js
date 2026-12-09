/* «Unser Zuhause» – Frühstück, Früchte und Snacks.
   Landet jede Woche automatisch auf der Einkaufsliste. Gibt es das Produkt in den Wochendaten
   (z. B. in Aktion), wird dieses genommen, sonst ein Standardprodukt mit geschätztem Preis.
   Anpassungen (Menge, an/aus) werden gemeinsam gespeichert unter haushalte/<id>/einkauf/basis. */

const BASIS = [
  /* Frühstück: Shake (Person 2) */
  { id: "quark", group: "Frühstück", who: 1, name: "Magerquark", qty: 1750, step: 250, match: /magerquark/i,
    def: { name: "Magerquark", label: "500 g", store: "Migros", unit: "g", pack: 500, price: 2.40, cat: "kuehl" } },
  { id: "milch", group: "Frühstück", who: 2, name: "Milch", qty: 4, step: 1, match: /^(bio-)?(vollmilch|milch|drink)\b/i,
    def: { name: "Milch", label: "1 Liter", store: "Migros", unit: "stk", pack: 1, price: 1.65, cat: "kuehl" } },
  { id: "beeren", group: "Frühstück", who: 1, name: "TK-Beeren (Himbeeren, Erdbeeren, Heidelbeeren)", qty: 750, step: 250, match: /(beeren|himbeer|heidelbeer|blaubeer).*(tk|tief)|(tk|tief).*(beeren|himbeer)/i,
    def: { name: "Beerenmischung tiefgekühlt", label: "750 g", store: "Aldi", unit: "g", pack: 750, price: 5.49, cat: "tk" } },
  { id: "hafer", group: "Frühstück", who: 2, name: "Haferflocken", qty: 700, step: 100, match: /haferflocken/i,
    def: { name: "Haferflocken", label: "1 kg", store: "Migros", unit: "g", pack: 1000, price: 2.20, cat: "vorrat" } },
  /* Frühstück: Person 1 */
  { id: "eier", group: "Frühstück", who: 0, name: "Eier", qty: 8, step: 2, match: /\beier\b|freilandeier/i,
    def: { name: "Freilandeier", label: "10 Stück", store: "Aldi", unit: "stk", pack: 10, price: 4.49, cat: "kuehl" } },
  { id: "brot", group: "Frühstück", who: 0, name: "Brot", qty: 2, step: 1, match: /ruchbrot|halbweissbrot|vollkornbrot|^brot/i,
    def: { name: "Ruchbrot", label: "500 g", store: "Migros", unit: "stk", pack: 1, price: 2.80, cat: "brot" } },
  { id: "butter", group: "Frühstück", who: 0, name: "Butter", qty: 250, step: 125, match: /^(bio-)?(vorzugs|koch)?butter\b/i,
    def: { name: "Butter", label: "250 g", store: "Migros", unit: "g", pack: 250, price: 3.30, cat: "kuehl" } },
  /* Snacks */
  { id: "joghurt", group: "Snacks", who: 2, name: "Naturjoghurt", qty: 1000, step: 500, match: /joghurt nature|naturjoghurt|jogurt nature/i,
    def: { name: "Naturjoghurt", label: "500 g", store: "Migros", unit: "g", pack: 500, price: 1.60, cat: "kuehl" } },
  { id: "nuesse", group: "Snacks", who: 2, name: "Nüsse (ungesalzen)", qty: 200, step: 100, match: /nussmischung|walnuss|mandeln|haselnuss|cashew/i,
    def: { name: "Nussmischung ungesalzen", label: "200 g", store: "Aldi", unit: "g", pack: 200, price: 3.29, cat: "vorrat" } },
  { id: "ruebli", group: "Snacks", who: 2, name: "Rüebli zum Knabbern", alt: { g: 500 }, qty: 4, step: 2, match: /^(bio-)?karotten|rüebli/i,
    def: { name: "Karotten", label: "1 kg, ca. 8 Stück", store: "Migros", unit: "stk", pack: 8, price: 2.00, cat: "gemuese" } },
  { id: "hummus", group: "Snacks", who: 2, name: "Hummus", qty: 200, step: 200, match: /hummus/i, off: true,
    def: { name: "Hummus", label: "200 g", store: "Migros", unit: "g", pack: 200, price: 2.60, cat: "kuehl" } }
];

/* Saisonale Früchte Schweiz, nach Monat (0 = Januar) */
const FRUIT = {
  aepfel: { name: "Äpfel", match: /äpfel|apfel/i, alt: { stk: 9 }, qty: 1500, step: 500, def: { name: "Äpfel Schweiz", label: "1 kg", store: "Migros", unit: "g", pack: 1000, price: 3.40, cat: "gemuese" } },
  birnen: { name: "Birnen", match: /birnen/i, alt: { stk: 6 }, qty: 1000, step: 500, def: { name: "Birnen Schweiz", label: "1 kg", store: "Migros", unit: "g", pack: 1000, price: 3.60, cat: "gemuese" } },
  clementinen: { name: "Clementinen / Mandarinen", match: /clementin|mandarin/i, alt: { stk: 15 }, qty: 1500, step: 500, def: { name: "Clementinen", label: "1,5 kg", store: "Migros", unit: "g", pack: 1500, price: 4.90, cat: "gemuese" } },
  orangen: { name: "Orangen", match: /orangen/i, alt: { stk: 8 }, qty: 1500, step: 500, def: { name: "Orangen", label: "1,5 kg", store: "Migros", unit: "g", pack: 1500, price: 3.90, cat: "gemuese" } },
  kiwi: { name: "Kiwi", match: /kiwi/i, alt: { g: 600 }, qty: 6, step: 2, def: { name: "Kiwi", label: "Schale, 6 Stück", store: "Aldi", unit: "stk", pack: 6, price: 2.49, cat: "gemuese" } },
  rhabarber: { name: "Rhabarber", match: /rhabarber/i, qty: 500, step: 250, def: { name: "Rhabarber Schweiz", label: "500 g", store: "Migros", unit: "g", pack: 500, price: 3.50, cat: "gemuese" } },
  erdbeeren: { name: "Erdbeeren", match: /erdbeeren(?!.*tk)/i, qty: 1000, step: 500, def: { name: "Erdbeeren Schweiz", label: "500 g", store: "Migros", unit: "g", pack: 500, price: 4.50, cat: "gemuese" } },
  kirschen: { name: "Kirschen", match: /kirschen/i, qty: 500, step: 250, def: { name: "Kirschen Schweiz", label: "500 g", store: "Migros", unit: "g", pack: 500, price: 6.50, cat: "gemuese" } },
  aprikosen: { name: "Aprikosen", match: /aprikosen/i, qty: 1000, step: 500, def: { name: "Aprikosen", label: "1 kg", store: "Migros", unit: "g", pack: 1000, price: 5.90, cat: "gemuese" } },
  pfirsiche: { name: "Pfirsiche / Nektarinen", match: /pfirsich|nektarin/i, qty: 1000, step: 500, def: { name: "Nektarinen", label: "1 kg", store: "Migros", unit: "g", pack: 1000, price: 4.50, cat: "gemuese" } },
  heidelbeeren: { name: "Heidelbeeren", match: /heidelbeeren(?!.*tk)/i, qty: 250, step: 125, def: { name: "Heidelbeeren", label: "250 g", store: "Migros", unit: "g", pack: 250, price: 3.95, cat: "gemuese" } },
  zwetschgen: { name: "Zwetschgen", match: /zwetschg|pflaum/i, qty: 1000, step: 500, def: { name: "Zwetschgen Schweiz", label: "1 kg", store: "Migros", unit: "g", pack: 1000, price: 4.90, cat: "gemuese" } },
  trauben: { name: "Trauben", match: /trauben/i, qty: 1000, step: 500, def: { name: "Trauben", label: "500 g", store: "Migros", unit: "g", pack: 500, price: 3.50, cat: "gemuese" } },
  bananen: { name: "Bananen", match: /banane/i, alt: { stk: 7 }, qty: 1000, step: 500, def: { name: "Bananen", label: "1 kg", store: "Aldi", unit: "g", pack: 1000, price: 2.29, cat: "gemuese" } }
};
const SEASON = [
  ["aepfel", "orangen", "kiwi"], ["aepfel", "orangen", "kiwi"], ["aepfel", "orangen", "birnen"], ["aepfel", "rhabarber", "orangen"],
  ["erdbeeren", "rhabarber", "aepfel"], ["erdbeeren", "kirschen", "aprikosen"], ["aprikosen", "heidelbeeren", "pfirsiche"], ["pfirsiche", "zwetschgen", "heidelbeeren"],
  ["zwetschgen", "trauben", "aepfel"], ["aepfel", "birnen", "trauben"], ["aepfel", "birnen", "clementinen"], ["aepfel", "clementinen", "birnen"]
];

function basisOverrides() { return (typeof X !== "undefined" && X.basis) || {}; }
function weekFruitIds(w) {
  if (Array.isArray(w.fruits) && w.fruits.length) return w.fruits.map(f => typeof f === "string" ? f : f.id).filter(id => FRUIT[id]);
  const ids = SEASON[parseDate(w.start).getMonth()].slice();
  /* Früchte, die diese Woche in Aktion sind, kommen zuerst */
  const deals = Object.keys(FRUIT).filter(id => Object.values(w.products).some(p => p.statt && FRUIT[id].match.test(p.name)));
  for (const id of deals) if (!ids.includes(id)) { ids.unshift(id); ids.pop(); }
  return ids;
}
/* Liste aller Basis-Positionen einer Woche, mit aufgelöstem Produkt */
function basisList(w) {
  const ov = basisOverrides();
  const items = BASIS.map(b => ({ ...b }))
    .concat(weekFruitIds(w).map(id => ({ id: "f_" + id, group: "Früchte", who: 2, ...FRUIT[id] })));
  /* Zusatzfrüchte, die ihr selbst eingeschaltet habt */
  for (const [id, o] of Object.entries(ov)) if (id.startsWith("f_") && o && o.extra && FRUIT[id.slice(2)] && !items.some(i => i.id === id)) items.push({ id, group: "Früchte", who: 2, ...FRUIT[id.slice(2)] });
  return items.map(it => {
    const o = ov[it.id] || {};
    const ok = k => it.match.test(w.products[k].name) && (w.products[k].unit === it.def.unit || (it.alt && it.alt[w.products[k].unit]));
    let key = Object.keys(w.products).filter(k => !k.startsWith("b_")).find(ok);
    if (!key) { key = "b_" + it.id; if (!w.products[key]) w.products[key] = { ...it.def, approx: true }; }
    const p = w.products[key], unit = p.unit;
    const baseQty = unit === it.def.unit ? it.qty : it.alt[unit];
    const step = unit === it.def.unit ? (it.step || 1) : Math.max(1, Math.round((it.step || 1) * baseQty / it.qty));
    const qty = typeof o.qty === "number" && (o.unit || it.def.unit) === unit ? o.qty : baseQty;
    return { ...it, key, qty, step, unit, off: typeof o.off === "boolean" ? o.off : !!it.off, fromWeek: !key.startsWith("b_"), p };
  });
}
function basisItems(w) { return basisList(w).filter(b => !b.off && b.qty > 0); }
function basisQtyText(b) {
  const u = b.p.unit, n = b.qty;
  if (u === "g") return n >= 1000 ? fmtNum(n / 1000) + " kg" : n + " g";
  if (b.id === "milch") return n + (n === 1 ? " Liter" : " Liter");
  return n + (b.id === "brot" ? (n === 1 ? " Brot" : " Brote") : " Stück");
}
function basisCost(w) {
  return basisItems(w).reduce((a, b) => a + Math.max(1, Math.ceil(b.qty / b.p.pack - 1e-9)) * b.p.price, 0);
}

/* Karte in der Wochenansicht */
function basisCard(w) {
  const all = basisList(w), on = all.filter(b => !b.off);
  const names = [pname(0), pname(1)];
  const grp = g => on.filter(b => b.group === g);
  const fr = grp("Früchte").map(b => b.name).join(", ");
  const sn = grp("Snacks").map(b => b.name).join(", ");
  const deal = on.filter(b => b.p.statt).map(b => b.p.name);
  return `<div class="card basis">
    <div class="spread"><h2>Frühstück, Früchte & Snacks</h2><span class="num small muted">ca. ${chf(basisCost(w))}</span></div>
    <div class="brow"><span class="eyebrow">Shake für ${esc(names[1])}, jeden Morgen</span>
      <span>250 g Magerquark · 300 ml Milch · 100 g TK-Beeren · 40 g Haferflocken, alles mixen</span></div>
    <div class="brow"><span class="eyebrow">Frühstück für ${esc(names[0])}</span>
      <span>Eier, Porridge (50 g Haferflocken, 200 ml Milch, Früchte), Brot mit Butter, Früchte</span></div>
    ${fr ? `<div class="brow"><span class="eyebrow">Früchte der Saison</span><span>${esc(fr)}</span></div>` : ""}
    ${sn ? `<div class="brow"><span class="eyebrow">Snacks</span><span>${esc(sn)}</span></div>` : ""}
    ${deal.length ? `<p class="small" style="color:var(--tomato)">Diese Woche in Aktion: ${esc(deal.join(", "))}</p>` : ""}
    <p class="small muted">Steht automatisch auf der Einkaufsliste. Was ihr noch zu Hause habt, markiert ihr dort mit «Haben wir».</p>
    <button class="btn soft" data-basisedit="${w.id}">Mengen anpassen</button>
  </div>`;
}
function basisSheet(w) {
  sheetCtx = { type: "basis", week: w.id };
  const all = basisList(w), month = parseDate(w.start).getMonth();
  const shown = new Set(all.map(b => b.id));
  const moreFruit = Object.keys(FRUIT).filter(id => !shown.has("f_" + id));
  const groups = ["Frühstück", "Früchte", "Snacks"];
  return `<div class="grab"><span class="handle"></span><button class="close" data-act="close" aria-label="Schliessen">×</button></div>
    <div class="content" style="padding-top:0">
      <h2>Frühstück, Früchte & Snacks</h2>
      <p class="small muted">Mengen pro Woche für euch beide. Gilt ab jetzt für jede Woche.</p>
      ${groups.map(g => `<div class="section"><h3>${g}</h3><div class="plist">${all.filter(b => b.group === g).map(b => `
        <div class="pset${b.off ? " off" : ""}">
          <label class="switch"><input type="checkbox" data-bon="${b.id}"${b.off ? "" : " checked"}><span><b>${esc(b.name)}</b><br><span class="small muted">${esc(b.p.name)} · ${esc(b.p.label)} · ${b.p.store}${b.p.statt ? " · Aktion" : ""}</span></span></label>
          <span class="row"><button class="chip" data-bstep="${b.id}" data-d="-1" aria-label="Weniger">−</button><b class="num">${basisQtyText(b)}</b><button class="chip" data-bstep="${b.id}" data-d="1" aria-label="Mehr">+</button></span>
        </div>`).join("")}</div></div>`).join("")}
      ${moreFruit.length ? `<div class="section"><h3>Weitere Früchte</h3><div class="row" style="flex-wrap:wrap">${moreFruit.map(id => `<button class="chip" data-baddfruit="${id}">+ ${FRUIT[id].name}</button>`).join("")}</div>
        <p class="small muted">Vorgeschlagen für ${MONTHS[month]}: ${SEASON[month].map(id => FRUIT[id].name).join(", ")}.</p></div>` : ""}
    </div>`;
}
function basisSet(id, patchObj) {
  if (typeof X === "undefined") return;
  if (!X.basis) X.basis = {};
  X.basis[id] = { ...(X.basis[id] || {}), ...patchObj };
  xPatch("einkauf/basis", { [id]: X.basis[id] });
}
function basisRefresh(w) { const y = $("sheet").scrollTop; $("sheet").innerHTML = basisSheet(w); $("sheet").scrollTop = y; render(true); }

$("view").addEventListener("click", e => {
  const t = e.target.closest("button[data-basisedit]"); if (!t) return;
  openSheet(basisSheet(weekById[t.dataset.basisedit]), true);
});
$("sheet").addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t || !sheetCtx || sheetCtx.type !== "basis") return;
  const w = weekById[sheetCtx.week], d = t.dataset;
  if (d.bstep) {
    const b = basisList(w).find(x => x.id === d.bstep); if (!b) return;
    basisSet(b.id, { qty: Math.max(0, b.qty + Number(d.d) * (b.step || 1)), unit: b.unit, off: false });
    return basisRefresh(w);
  }
  if (d.baddfruit) { basisSet("f_" + d.baddfruit, { extra: true, off: false }); return basisRefresh(w); }
});
$("sheet").addEventListener("change", e => {
  if (!sheetCtx || sheetCtx.type !== "basis") return;
  const t = e.target; if (!t.dataset.bon) return;
  basisSet(t.dataset.bon, { off: !t.checked });
  basisRefresh(weekById[sheetCtx.week]);
});
