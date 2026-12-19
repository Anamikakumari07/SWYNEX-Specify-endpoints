# SWYNEX Backend Internship — Task 1

## Specify endpoints: Simulated Inventory API

This project defines and demonstrates GET, POST and PATCH endpoints using only the supplied fictional practice inputs. It is a local simulation, not a production service.

## Requirements

- Node.js 18 or newer (uses built-in Node modules; no npm packages required).
- Windows, macOS or Linux terminal.

## Run

1. Open a terminal in this project folder.
2. Start the API:
   ```bash
   node src/server.js
   ```
3. In a second terminal, run validation:
   ```bash
   node tests/run-tests.js
   ```
4. Open `http://localhost:3000/api/inventory` in a browser to see the initial records.

The server listens on port 3000. Set a different port with the `PORT` environment variable if needed.

## Deliverables

- `docs/API-CONTRACT.md` — routes, request/response behavior, status codes, data model, assumptions and limitations.
- `data/practice-data-original.csv`, `data/mock-input-original.json`, `data/data-dictionary.csv` — supplied inputs copied unchanged.
- `data/working-output.json` — working copy with generated record IDs; original fields and values are preserved.
- `tests/run-tests.js` — runnable HTTP validation tests.
- `evidence/test-results.txt` — observed output from a test run.
- `data/validation-results.csv` — completed validation template with expected and observed outcomes.

## Validation summary

The tests cover a normal GET request, missing required input, a negative quantity constraint violation, successful POST, and successful PATCH. Expected and observed results are recorded in `data/validation-results.csv` and the terminal log in `evidence/test-results.txt`.

## Assumptions and limitations

See the **Assumptions and decisions** section in `docs/API-CONTRACT.md`. In particular, SKU is not unique in the supplied dataset, so generated `record_id` values are used to address individual rows. The API uses in-memory data; changes are lost when the process stops. No authentication, authorization, database, or production deployment is included because the brief asks for endpoint specification in a simulated case.

## Safety

All supplied records are fictional practice data. Do not add passwords, API keys, personal information, or real customer/student records.
