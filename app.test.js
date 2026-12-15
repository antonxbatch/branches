const { describe, it, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('./app');

let server;
let baseUrl;

before(() => {
  return new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://localhost:${port}`;
      resolve();
    });
  });
});

after(() => {
  server.close();
});

describe('GET /api/health', () => {
  it('should return 200 and status ok', async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    const body = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(body.status, 'ok');
    assert.strictEqual(body.message, 'API is healthy');
  });
});
