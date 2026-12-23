const BASE = "https://alertadata.com";
const FIELDS = { t: "title", k: "type", c: "country_code", cn_en: "country", cn: "country_local", loc: "location", cat_en: "category", org: "organisation", src: "source", d: "date" };
const EMPTY = new Set(["", "null", "n/a", "-", "\u2014", "none", "undefined"]);
function isEmpty(v) { return v === null || v === undefined || EMPTY.has(String(v).trim().toLowerCase()); }
async function getJson(path, fetchImpl) {
  const f = fetchImpl || globalThis.fetch;
  if (typeof f !== "function") throw new Error("alertadata needs Node 18+ (native fetch)");
  const res = await f(BASE + path, { headers: { accept: "application/json", "user-agent": "alertadata-js/0.1.1" } });
  if (!res.ok) throw new Error("Alertadata request failed: HTTP " + res.status + " " + path);
  return res.json();
}
function normalise(item) {
  const row = {};
  for (const [k, name] of Object.entries(FIELDS)) if (!isEmpty(item[k])) row[name] = String(item[k]).trim();
  return row;
}
async function summary(opts = {}) { return getJson("/cifras.json", opts.fetch); }
async function sample(opts = {}) {
  const { country, type, query, limit, fetch: f } = opts;
  const data = await getJson("/buscador-muestra.json", f);
  let rows = (data.items || []).map(normalise).filter((r) => Object.values(FIELDS).every((n) => !isEmpty(r[n])));
  if (country) { const c = String(country).toLowerCase(); rows = rows.filter((r) => [r.country, r.country_local, r.country_code].some((v) => v.toLowerCase() === c)); }
  if (type) { const t = String(type).toLowerCase(); rows = rows.filter((r) => r.type === t || r.category.toLowerCase().includes(t)); }
  if (query) { const q = String(query).toLowerCase(); rows = rows.filter((r) => Object.values(r).some((v) => v.toLowerCase().includes(q))); }
  if (limit) rows = rows.slice(0, Number(limit));
  return rows;
}
function cell(v) { const s = String(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function toCsv(rows) {
  if (!rows || !rows.length) return "";
  const cols = Object.values(FIELDS);
  return [cols.join(",")].concat(rows.map((r) => cols.map((c) => cell(r[c])).join(","))).join("\n") + "\n";
}
module.exports = { summary, sample, toCsv, FIELDS: Object.values(FIELDS) };
