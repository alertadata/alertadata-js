# alertadata (JavaScript)

> **Explore & Download Full Daily Data on Alertadata**
> - **Interactive live explorer:** [Search public tenders, grants & new companies in your browser](https://alertadata.com/explorer/?ref=npm)
> - **Free updated samples:** [Download fresh CSV/JSON samples](https://alertadata.com/samples?ref=npm)
> - **Full catalog (53 unique products):** [44 live APIs & 31 daily CSV/JSON packs](https://alertadata.com/catalog?ref=npm) · [AI Agents & MCP](https://alertadata.com/agents?ref=npm)
> - **Launch offer:** **50% off** with code `LAUNCH50` until 16 March 2027 on standard Gumroad full data packs (excludes Apify API plans and the $9.90 Spain & Portugal starter pack).

Official, zero-dependency Node.js client for [Alertadata](https://alertadata.com/?ref=npm): direct-from-source public tenders, building permits, company records, job postings and economic calendar datasets.

## Install

```bash
npm install alertadata
# or straight from GitHub
npm install github:alertadata/alertadata-js
```

Requires Node 18+ (native `fetch`). Works with ESM and CommonJS.

## 10-line quickstart (live sample -> clean CSV)

```js
import { writeFileSync } from "node:fs";
import { summary, sample, toCsv } from "alertadata";

// 1. Fetch today's live dataset figures from Alertadata
const stats = await summary();
console.log("Daily index:", stats.indice_diario);

// 2. Pull fresh public tenders / building permits with zero empty fields
const rows = await sample({ country: "Spain", type: "tender", limit: 25 });
writeFileSync("alertadata_tenders.csv", toCsv(rows), "utf8");
// Full daily history & live APIs -> https://alertadata.com/catalog?ref=npm
```

`sample()` options: `country` (English, local name or ISO code), `type` (`tender` / `permit`), `query` (free text), `limit`.

## CLI

```bash
npx alertadata summary
npx alertadata sample --country Spain
npx alertadata sample --type tender --limit 50 --csv > tenders.csv
```

## Fields

`title`, `type`, `country_code`, `country`, `country_local`, `location`, `category`, `organisation`, `source`, `date`. Every row is complete (no empty fields).

## No-code and other tools

- **Interactive explorer:** [alertadata.com/explorer](https://alertadata.com/explorer/?ref=npm)
- **Google Sheets:** the free sample is in `data/sample.csv`. In any sheet: `=IMPORTDATA("https://raw.githubusercontent.com/alertadata/alertadata-js/main/data/sample.csv")`
- **Python:** `pip install alertadata` ([PyPI](https://pypi.org/project/alertadata/))
- **Notebook:** [Open in Colab](https://colab.research.google.com/github/alertadata/alertadata-mcp/blob/main/notebooks/alertadata_public_tenders_permits_quickstart.ipynb)
- **MCP Server:** `https://alertadata.com/mcp` ([docs](https://alertadata.com/agents?ref=npm))

## Full datasets

The free sample includes 300+ live rows. Full, daily-updated packs (50% off with `LAUNCH50` until 16 March 2027 on standard Gumroad packs; excludes Apify API plans and the $9.90 Spain & Portugal starter pack):

- [Full catalog](https://alertadata.com/catalog?ref=npm) · [Free samples](https://alertadata.com/samples?ref=npm)
- Standard Gumroad packs (with `LAUNCH50`): [US Job Postings](https://alertadata.gumroad.com/l/grukcz/LAUNCH50?ref=npm) · [Worldwide Job Postings](https://alertadata.gumroad.com/l/ijcciz/LAUNCH50?ref=npm) · [Worldwide Public Tenders](https://alertadata.gumroad.com/l/sequc/LAUNCH50?ref=npm)
- Spain & Portugal tenders + company register starter pack ($9.90, regular price — `LAUNCH50` does not apply): [Gumroad](https://alertadata.gumroad.com/l/espana-portugal-licitaciones-borme?ref=npm)

Support: `soporte@alertadata.com` · License: MIT
