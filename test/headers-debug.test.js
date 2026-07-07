import test from 'node:test';
import assert from 'node:assert/strict';

import { serializeHeaders, parseStoredHeaders } from '../src/headers-debug.js';

test('serializeHeaders stores key/value header pairs', () => {
  const text = serializeHeaders([
    { key: 'Delivered-To', value: 'user+test@example.com' },
    { name: 'X-Forwarded-To', value: 'relay@example.com' },
  ]);

  assert.deepEqual(JSON.parse(text), [
    { key: 'Delivered-To', value: 'user+test@example.com' },
    { key: 'X-Forwarded-To', value: 'relay@example.com' },
  ]);
});

test('parseStoredHeaders returns [] for invalid json', () => {
  assert.deepEqual(parseStoredHeaders('not-json'), []);
});
