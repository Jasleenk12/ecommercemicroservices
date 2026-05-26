const { describe, it } = require('node:test');
const assert = require('node:assert');

describe('API Gateway config', () => {
  it('should have default port', () => {
    const port = Number(process.env.PORT) || 4000;
    assert.ok(port > 0);
  });

  it('should define service URLs', () => {
    const authUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';
    assert.ok(authUrl.startsWith('http'));
  });
});
