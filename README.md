# Fhulufhelo Moses Takalani | Informatics portfolio

A static GitHub Pages portfolio featuring six practical learning projects using simulated business data. Final year BSc Informatics at UNISA: 2027; expected formal graduation: 2028. The demonstrations use fictional records and are not production systems.

## Featured engineering case study: LedgerLab

[Source, architecture and tests](projects/ledger/README.md) · [Case study](https://bramosmt94-wq.github.io/projects/ledger/)

A Node.js / SQLite REST API with integer-cent transfers, atomic updates, idempotency, persistence, automated tests and a local browser client. Includes a Dockerfile and CI workflow. Fictional accounts only.

## Run
Extract the ZIP, then open `index.html` in a browser. All six demos are embedded in the page. Keep the accompanying folders alongside it to access the Excel workbook, SQL database, Python script and documentation. Browser storage is local to the browser and origin. No server or dependencies are required.

## Projects
| Demo | Source / assets |
|---|---|
| Mining | data/mining.csv, docs/power-bi.md |
| Inventory | data/inventory.csv, sql/schema.sql, sql/seed.sql, sql/queries.sql, sql/inventory.sqlite, docs/inventory.md |
| Finance | data/finance.csv, data/financial-dashboard.xlsx, docs/power-bi.md |
| Procurement | data/procurement.csv, docs/procurement.md |
| Banking | data/bank.csv, python/analyse_bank.py |
| Job tracker | JavaScript embedded in index.html; starts empty and uses localStorage |

## Live portfolio
Visit [the portfolio](https://bramosmt94-wq.github.io/). The site is hosted from the `main` branch through GitHub Pages.

## Development notes
- The contact section links to the GitHub profile and the source repository.
- The analytics guides describe KPI calculations and steps to reproduce the dashboards in Power BI Desktop. Native PBIX files are not included.
- Treat inventory and procurement as single-user prototypes, not production systems. All demo records are fictional; do not enter confidential application or business data.
- Run `node python/test-browser-logic.cjs` for simulated interaction tests and `python python/analyse_bank.py` for the banking analysis. The browser prototypes do not require a backend.
