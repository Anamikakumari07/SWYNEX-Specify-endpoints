# Inventory API Contract — Task 1: Specify Endpoints

**Project:** Simulated Inventory API  
**Base URL:** `http://localhost:3000/api`  
**Data:** Supplied fictional practice dataset (24 records)

## 1. Data Model

| Field | Type | Required on POST | Validation / Meaning |
|---|---|---|---|
| `record_id` | string | No | Server-generated unique identifier. Cannot be changed by clients. |
| `sku` | string | Yes | Synthetic identifier. Preserved as text. Not assumed unique. |
| `name` | string | Yes | Non-empty fictional item name. |
| `quantity` | integer | Yes | Non-negative quantity. Unit is not specified. |
| `reorder_level` | integer | Yes | Non-negative reorder threshold. Unit is not specified. |
| `role` | string | Yes | Non-empty role value. No authorization behavior is defined. |

## 2. API Endpoints

| Method | Route | Purpose | Success Response | Error Responses |
|---|---|---|---|---|
| GET | `/inventory` | Return all inventory records. | `200 OK` — object containing count and data. | `404 Not Found` — invalid route. |
| GET | `/inventory/{record_id}` | Return one record. | `200 OK` — JSON record. | `404 Not Found` — record not found. |
| POST | `/inventory` | Create a new record. | `201 Created` — created record. | `400 Bad Request` — malformed JSON or invalid fields. |
| PATCH | `/inventory/{record_id}` | Partially update an existing record. | `200 OK` — updated record. | `400 Bad Request` — invalid update; `404 Not Found` — record not found. |

## 3. Request Examples

### POST `/api/inventory`

```json
{
  "sku": "SKU-009",
  "name": "Sample D",
  "quantity": 5,
  "reorder_level": 3,
  "role": "owner"
}
```

### PATCH `/api/inventory/REC-001`

```json
{
  "quantity": 7
}
```

## 4. Response Examples

### GET `/api/inventory` — 200 OK

```json
{
  "count": 24,
  "data": []
}
```

The `data` array contains the inventory records.

### POST — 201 Created

```json
{
  "record_id": "REC-025",
  "sku": "SKU-009",
  "name": "Sample D",
  "quantity": 5,
  "reorder_level": 3,
  "role": "owner"
}
```

### PATCH — 200 OK

Returns the updated inventory record.

### 400 Bad Request

```json
{
  "error": "quantity must be a non-negative integer"
}
```

### 404 Not Found

```json
{
  "error": "Inventory record not found"
}
```

## 5. Validation Rules

- Request body must be a JSON object.
- POST requires all five editable fields.
- `sku`, `name`, and `role` must be non-empty strings.
- `quantity` and `reorder_level` must be non-negative integers.
- PATCH must contain at least one editable field.
- Unknown or read-only fields are rejected.
- Duplicate SKUs are allowed.

## 6. Assumptions and Decisions

1. The supplied dataset contains 24 records and five original fields.
2. SKU values may repeat, so a separate `record_id` is generated for each record.
3. SKU is preserved as text.
4. No unit is invented for quantity or reorder level.
5. Validation rules are implementation assumptions for this simulation.
6. Role is treated as descriptive text, not as an authorization mechanism.
7. Data is stored in memory. Changes are lost when the server stops.
8. Restarting the server reloads the initial JSON data.
9. Only GET, POST, and PATCH methods are implemented.

## 7. Original-to-Output Workflow

All project files are stored in the repository root folder.

- `practice-data-original.csv` — supplied original CSV.
- `mock-input-original.json` — supplied original JSON.
- `data-dictionary.csv` — supplied data dictionary.
- `working-output.json` — working data with generated record IDs.
- `server.js` — local simulated API.
- `run-tests.js` — HTTP validation tests.
- `test-results.txt` — observed test output.
- `validation-results.csv` — validation evidence.
- `validation-template-original.csv` — original validation template.

## 8. Limitations

- This is a local simulation, not a production API.
- No database or permanent storage is used.
- No authentication or authorization is implemented.
- No DELETE endpoint is included.
- No production deployment is included.
