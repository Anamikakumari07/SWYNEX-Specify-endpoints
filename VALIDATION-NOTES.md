# Validation evidence

The API was started locally with Node.js and the HTTP test script was executed against `http://127.0.0.1:3000`. The observed terminal output is preserved in `test-results.txt`.

All five tests passed in this local run: normal GET (24 records), missing required input, negative quantity constraint, valid POST, and valid PATCH. Re-run using `node tests/run-tests.js` to reproduce.
