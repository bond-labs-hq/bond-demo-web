import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice } from '../src/format.js';

test('formatea en euros', () => {
  assert.match(formatPrice(2.8), /2,80/);
});
