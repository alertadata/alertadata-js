const assert = require("assert");
const { summary, sample, toCsv, FIELDS } = require("./index.js");
const BAD = new Set(["", "null", "n/a", "-", "\u2014"]);
(async () => {
  const s = await summary(); assert(s.indice_diario && s.indice_diario.categorias, "summary");
  const rows = await sample(); assert.strictEqual(rows.length, 310, "310 rows, got " + rows.length);
  let empty = 0; for (const r of rows) for (const f of FIELDS) if (r[f] === undefined || BAD.has(String(r[f]).trim().toLowerCase())) empty++;
  assert.strictEqual(empty, 0, "empty cells: " + empty);
  const es = await sample({ country: "Spain" }); assert(es.length > 0);
  assert(toCsv(rows).trim().split("\n").length >= 311);
  const m = await import("./index.mjs"); assert.strictEqual(typeof m.sample, "function");
  console.log("OK rows=" + rows.length + " empty=" + empty + " spain=" + es.length);
})().catch((e) => { console.error("FAIL", e.message); process.exit(1); });
