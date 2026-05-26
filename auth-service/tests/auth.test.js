const { describe, it } = require('node:test');
const assert = require('node:assert');
const bcrypt = require('bcryptjs');

describe('Auth service utilities', () => {
  it('should hash and verify passwords', async () => {
    const password = 'testpassword123';
    const hash = await bcrypt.hash(password, 10);
    const isMatch = await bcrypt.compare(password, hash);
    assert.strictEqual(isMatch, true);
  });

  it('should reject wrong passwords', async () => {
    const hash = await bcrypt.hash('correct', 10);
    const isMatch = await bcrypt.compare('wrong', hash);
    assert.strictEqual(isMatch, false);
  });
});
