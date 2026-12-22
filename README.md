# alertadata (JavaScript)

> **Alertadata** — Direct-from-source public tenders, employer job postings, building permits, company records & official economic calendar: **53 unique products** (**44** live APIs on Apify · **31** daily CSV/JSON packages on Gumroad · **1,575,507** daily indexed records).
> **[Website](https://alertadata.com/?ref=github)** · **[Datasets](https://alertadata.com/datasets?ref=github)** · **[AI Agents & MCP](https://alertadata.com/agents?ref=github)** · Support: `soporte@alertadata.com`

Official, zero-dependency Node.js client for [Alertadata](https://alertadata.com/?ref=npm): direct-from-source public tenders, building permits, company records, job postings and economic calendar datasets.

## Install

    npm install alertadata
    # or straight from GitHub
    npm install github:alertadata/alertadata-js

Requires Node 18+ (native fetch). Works with ESM and CommonJS.

## Usage

```js
import { summary, sample, toCsv } from "alertadata"; // or: const { summary, sample, toCsv } = require("alertadata");

const s = await summary();                                  // daily figures from https://alertadata.com/cifras.json
const rows = await sample({ country: "Spain", type: "permit", limit: 20 });
console.log(toCsv(rows));                                   // clean CSV, no empty cells
```

sample() options: country (English, local name or ISO code), type (tender / permit), query (free text), limit.

## CLI

    npx alertadata summary
    npx alertadata sample --country Spain
    npx alertadata sample --type tender --limit 50 --csv > tenders.csv

## Fields

title, type, country_code, country, country_local, location, category, organisation, source, date. Every row is complete (no empty fields).

## No-code and other tools

- Google Sheets: the free sample is in data/sample.csv. In any sheet: =IMPORTDATA("https://raw.githubusercontent.com/alertadata/alertadata-js/main/data/sample.csv")
- Python: pip install alertadata ([PyPI](https://pypi.org/project/alertadata/))
- Notebook: [Open in Colab](https://colab.research.google.com/github/alertadata/alertadata-mcp/blob/main/notebooks/alertadata_public_tenders_permits_quickstart.ipynb)

## Full datasets

The free sample has 310 rows. Full, daily-updated packs:

- [Full catalog](https://alertadata.com/catalog?ref=npm)
- Gumroad packs: [pack 1](https://gumroad.com/l/grukcz/LAUNCH50?ref=npm) · [pack 2](https://gumroad.com/l/ijcciz/LAUNCH50?ref=npm) · [pack 3](https://gumroad.com/l/sequc/LAUNCH50?ref=npm)
- Spain & Portugal tenders + company register pack (9.90 USD): [https://gumroad.com/l/espana-portugal-licitaciones-borme?ref=npm](https://gumroad.com/l/espana-portugal-licitaciones-borme?ref=npm)

Support: soporte@alertadata.com · License: MIT
