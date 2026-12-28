const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const dataPath = path.join(__dirname, 'working-output.json');

let records = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
let nextId = records.length + 1;

const PORT = Number(process.env.PORT || 3000);

const editableFields = [
  'sku',
  'name',
  'quantity',
  'reorder_level',
  'role'
];

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8'
  });

  res.end(JSON.stringify(body, null, 2));
}

function validateRecord(body, partial = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a JSON object';
  }

  const keys = Object.keys(body);

  if (keys.some(k => !editableFields.includes(k))) {
    return 'Request contains an unknown or read-only field';
  }

  if (partial && keys.length === 0) {
    return 'PATCH body must contain at least one editable field';
  }

  const required = [
    'sku',
    'name',
    'quantity',
    'reorder_level',
    'role'
  ];

  if (!partial) {
    const missing = required.filter(k => !(k in body));

    if (missing.length) {
      return `Missing required field(s): ${missing.join(', ')}`;
    }
  }

  for (const key of ['sku', 'name', 'role']) {
    if (
      key in body &&
      (typeof body[key] !== 'string' || body[key].trim() === '')
    ) {
      return `${key} must be a non-empty string`;
    }
  }

  for (const key of ['quantity', 'reorder_level']) {
    if (
      key in body &&
      (!Number.isInteger(body[key]) || body[key] < 0)
    ) {
      return `${key} must be a non-negative integer`;
    }
  }

  return null;
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = '';

    req.on('data', chunk => {
      raw += chunk;

      if (raw.length > 1000000) {
        reject(new Error('Request body too large'));
      }
    });

    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Malformed JSON'));
      }
    });

    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(
    req.url,
    `http://${req.headers.host || 'localhost'}`
  );

  const parts = url.pathname.split('/').filter(Boolean);

  if (
    parts[0] !== 'api' ||
    parts[1] !== 'inventory' ||
    parts.length > 3
  ) {
    return send(res, 404, { error: 'Route not found' });
  }

  const recordId = parts[2];

  // GET: Get all inventory records
  if (req.method === 'GET' && !recordId) {
    return send(res, 200, {
      count: records.length,
      data: records
    });
  }

  // GET: Get one inventory record
  if (req.method === 'GET' && recordId) {
    const record = records.find(
      r => r.record_id === recordId
    );

    return record
      ? send(res, 200, record)
      : send(res, 404, {
          error: 'Inventory record not found'
        });
  }

  // POST: Create a new inventory record
  if (req.method === 'POST' && !recordId) {
    try {
      const body = await readJson(req);

      const error = validateRecord(body);

      if (error) {
        return send(res, 400, { error });
      }

      const created = {
        record_id: `REC-${String(nextId++).padStart(3, '0')}`,
        ...body
      };

      records.push(created);

      return send(res, 201, created);

    } catch (e) {
      return send(res, 400, { error: e.message });
    }
  }

  // PATCH: Update an existing inventory record
  if (req.method === 'PATCH' && recordId) {
    const index = records.findIndex(
      r => r.record_id === recordId
    );

    if (index === -1) {
      return send(res, 404, {
        error: 'Inventory record not found'
      });
    }

    try {
      const body = await readJson(req);

      const error = validateRecord(body, true);

      if (error) {
        return send(res, 400, { error });
      }

      records[index] = {
        ...records[index],
        ...body
      };

      return send(res, 200, records[index]);

    } catch (e) {
      return send(res, 400, { error: e.message });
    }
  }

  return send(res, 405, {
    error: 'Method not allowed for this route'
  });
});

server.listen(PORT, () => {
  console.log(
    `Inventory API running at http://localhost:${PORT}`
  );
});
