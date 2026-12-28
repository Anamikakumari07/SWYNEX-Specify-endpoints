# SWYNEX Backend Internship — Task 1

## Specify Endpoints: Simulated Inventory API

This project defines and demonstrates GET, POST and PATCH endpoints using the supplied fictional inventory practice data.

This is a local API simulation, not a production service.

## Requirements

- Node.js 18 or newer.
- Windows, macOS or Linux.
- No external npm packages are required.

## Project Files

- `server.js` — Main API server.
- `API-CONTRACT.md` — API routes, request/response formats and status codes.
- `working-output.json` — Working inventory data used by the API.
- `practice-data-original.csv` — Original practice dataset.
- `mock-input-original.json` — Original mock input.
- `data-dictionary.csv` — Field descriptions.
- `run-tests.js` — API validation test script.
- `test-results.txt` — Test result evidence.
- `validation-results.csv` — Expected and observed validation results.
- `validation-template-original.csv` — Original validation template.
- `VALIDATION-NOTES.md` — Validation notes.
- `task-brief.pdf` — Original task instructions.
- `learning-guide.pdf` — Learning guide.
- `submission-checklist.pdf` — Submission checklist.

## How to Run

### Step 1: Start the API

Open a terminal in the project folder and run:

```bash
node server.js
```

The API will run at:

```text
http://localhost:3000
```

### Step 2: Access the Inventory API

Open this URL in your browser:

```text
http://localhost:3000/api/inventory
```

### Step 3: Run Validation Tests

Open a second terminal in the project folder and run:

```bash
node run-tests.js
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/inventory` | Get all inventory records |
| GET | `/api/inventory/:id` | Get one inventory record |
| POST | `/api/inventory` | Create a new inventory record |
| PATCH | `/api/inventory/:id` | Update an existing record |

## Validation

The validation process covers:

- Normal GET request.
- Missing required fields.
- Negative quantity validation.
- Successful POST request.
- Successful PATCH request.

Expected and observed results are documented in `validation-results.csv` and `test-results.txt`.

## Assumptions and Limitations

- The supplied inventory data is used as the starting dataset.
- Generated `record_id` values identify individual records because SKU values may repeat.
- The API stores changes in memory.
- Changes are lost when the server stops.
- No database, authentication, authorization or production deployment is included.

## Safety

Only fictional practice data is used.

Do not add passwords, API keys, personal information or real customer/student records.
