# Inventory API Contract — Task 1: Specify Endpoints

**Project:** Simulated Inventory API  
**Base URL:** `http://localhost:3000/api`  
**Data:** Supplied fictional practice dataset (24 records)

## Data model

| Field | Type | Required on POST | Validation / meaning |
|---|---|---:|---|
| `record_id` | string | No (server-generated) | Unique identifier added for API operations; not part of supplied source fields and cannot be changed. |
| `sku` | string | Yes | Synthetic identifier; preserve as text (e.g. `SKU-001`). Not assumed unique because supplied data repeats SKUs. |
| `name` | string | Yes | Non-empty fictional item name. |
| `quantity` | integer | Yes | Non-negative quantity; unit is not specified in supplied files. |
| `reorder_level` | integer | Yes | Non-negative reorder threshold; unit is not specified in supplied files. |
| `role` | string | Yes | Non-empty role value. Supplied examples include `owner`, `requester`, and `agent`; no authorization behavior is defined by this task. |

## Endpoints

| Method | Route | Purpose | Success response | Error responses |
|---|---|---|---|---|
| GET | `/inventory` | Return all inventory records. | `200 OK` — JSON array and count. | `500 Internal Server Error` — unexpected server failure. |
| GET | `/inventory/{record_id}` | Return one record by its generated record ID. | `200 OK` — JSON record. | `404 Not Found` — record ID does not exist. |
| POST | `/inventory` | Create a record. Server generates `record_id`. | `201 Created` — created record. | `400 Bad Request` — malformed JSON, missing/invalid fields. |
| PATCH | `/inventory/{record_id}` | Partially update one existing record. Only supplied fields are changed. | `200 OK` — updated record. | `400 Bad Request` — empty patch, unknown field, or invalid value; `404 Not Found` — record ID does not exist. |

## Request examples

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
{ "quantity": 7 }
```

## Response examples

`201 Created`:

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

`400 Bad Request`:

```json
{ "error": "quantity must be a non-negative integer" }
```

## Assumptions and decisions

1. The source contains 24 rows and five fields: `sku`, `name`, `quantity`, `reorder_level`, `role`.
2. The same SKU appears in multiple rows. Therefore SKU is not treated as a unique key. A separate `record_id` is generated for each row so individual records can be fetched and patched without changing source values.
3. The data dictionary says SKU is a synthetic identifier and must be preserved as text. No unit is specified for either numeric field, so no unit is invented.
4. For API input validation, `sku`, `name`, and `role` must be non-empty strings; `quantity` and `reorder_level` must be non-negative integers. These are documented implementation assumptions, not explicit constraints in the supplied dictionary.
5. Role values are treated as descriptive strings. The task does not define role-based permissions or access control.
6. POST permits repeated SKUs because the supplied data demonstrates repeated SKU values and does not specify uniqueness.
7. Data is held in memory for this simulation. Restarting the server reloads the original 24-record JSON file; changes made during a run are not persisted.
8. Only GET, POST, and PATCH are implemented because these are the methods requested in the brief. No DELETE route is included.

## Original-to-output workflow

- `data/practice-data-original.csv`: unchanged supplied CSV.
- `data/mock-input-original.json`: unchanged supplied JSON.
- `data/working-output.json`: same 24 records and original five fields, with an additional generated `record_id` for API addressing.
- `src/server.js`: local simulated API.
- `tests/run-tests.js`: repeatable HTTP validation tests.
- `evidence/test-results.txt`: observed test output from running the tests.
