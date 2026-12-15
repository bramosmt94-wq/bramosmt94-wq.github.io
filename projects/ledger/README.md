# LedgerLab — transaction engineering case study

A local full-stack learning project for software engineering interviews. It models transfers between fictional accounts, not a real banking platform. The goal is to explain correctness, API design and trade-offs, not to claim banking experience.

## Run
Requires Node.js 22.16+ (built-in SQLite; no npm dependencies).
From the repository root:
```sh
node projects/ledger/server.mjs
node --test projects/ledger/test.mjs
```
Open http://127.0.0.1:3000. The default SQLite file is ledger.sqlite in the working directory. Delete it while the server is stopped to reset the fictional data. GitHub Pages displays the case study, not the backend.

## Architecture
Browser → HTTP JSON API → domain service → SQLite
- Accounts have an ID, name and balance in integer cents.
- Transfers reference sender and recipient; request_key is unique.
- BEGIN IMMEDIATE locks the write transaction; debit, credit and history insert succeed together or roll back.
- Prepared statements separate data from SQL. Idempotent retries return the original transfer; conflicting payloads return 409.
- Total funds stay constant during transfers. No floating-point currency arithmetic.

| Method | Route | Result |
|---|---|---|
| GET | /api/accounts | Sample balances |
| GET | /api/transfers | Latest 100 transfers |
| POST | /api/transfers | 201 new / 200 replay / 400 invalid / 404 unknown / 409 conflict |

Example:
```sh
curl -X POST http://127.0.0.1:3000/api/transfers -H 'Content-Type: application/json' -d '{"sender":"A100","recipient":"A200","cents":1250,"requestKey":"demo-key-001"}'
```

## Tests and limitations
Seven test cases cover debit/credit, conservation, rollback, duplicate retries, invalid input, SQL parameterization, persistence and HTTP status codes. Run the tests before discussing the project.
The app is intended for local use only: no authentication, authorization, TLS termination, reconciliation, fraud controls, multi-currency, production monitoring, immutable accounting journal or regulatory compliance. The history is a transfer log, not a complete double-entry accounting ledger. Production deployment would require those controls and further concurrency/security testing.

## Interview discussion
Why cents rather than floating point? What happens after a network timeout? What happens when two transfers compete for the same balance? Why use a transaction? How would you add authenticated ownership checks and a real double-entry journal?
