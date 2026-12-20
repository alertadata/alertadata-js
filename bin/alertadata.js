#!/usr/bin/env node
"use strict";
const { summary, sample, toCsv } = require("../index.js");
const [cmd, ...rest] = process.argv.slice(2);
const opts = {}; let csv = false;
for (let i = 0; i < rest.length; i++) { const a = rest[i];
  if (a === "--csv") csv = true; else if (a.startsWith("--")) opts[a.slice(2)] = rest[++i]; }
(async () => {
  if (cmd === "summary") {
    const s = await summary(); const c = (s.indice_diario || {}).categorias || {};
    console.log("Alertadata daily summary " + ((s.indice_diario || {}).fecha || ""));
    for (const [k, v] of Object.entries(c)) console.log("  " + k.padEnd(12) + String(v.registros).padStart(10) + " records  +" + v.nuevas + " new  " + v.fuentes + " sources");
    console.log("Full catalog: https://alertadata.com/catalog?ref=npm");
  } else if (cmd === "sample") {
    const rows = await sample(opts);
    if (csv) process.stdout.write(toCsv(rows));
    else { for (const r of rows) console.log(r.date + "  " + r.country.padEnd(14) + r.type.padEnd(8) + r.title.slice(0, 80)); console.log(rows.length + " rows · https://alertadata.com/catalog?ref=npm"); }
  } else {
    console.log("Usage: alertadata summary | alertadata sample [--country Spain] [--type tender|permit] [--query text] [--limit 20] [--csv]");
    process.exitCode = cmd ? 1 : 0;
  }
})().catch((e) => { console.error(e.message); process.exitCode = 1; });
