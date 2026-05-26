const { describe, it } = require('node:test');
const assert = require('node:assert');

describe('Cart calculations', () => {
  it('should calculate cart total correctly', () => {
    const items = [
      { price: 10, quantity: 2 },
      { price: 5, quantity: 3 },
    ];
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    assert.strictEqual(total, 35);
  });

  it('should handle empty cart', () => {
    const items = [];
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    assert.strictEqual(total, 0);
  });
});
