import { describe, it } from 'node:test';
import assert from 'node:assert';

describe('Frontend config', () => {
  it('should have default API URL', () => {
    const apiUrl = process.env.VITE_API_URL || 'http://localhost:4000';
    assert.ok(apiUrl.startsWith('http'));
  });
});
