import test from 'node:test';
import assert from 'node:assert/strict';
import { normalize } from '../src/data.js';

test('normalizes 9NTY list envelope', () => assert.deepEqual(normalize({ status: 'ok', data: [{ id: 'a' }] }), [{ id: 'a' }]));
test('normalizes Fortnite-API BR cosmetics envelope', () => assert.deepEqual(normalize({ status: 200, data: { br: [{ id: 'skin' }] } }), [{ id: 'skin' }]));
test('normalizes unreleased envelope', () => assert.deepEqual(normalize({ data: { unreleased: [{ id: 'leak' }] } }), [{ id: 'leak' }]));
test('normalizes item list envelope', () => assert.deepEqual(normalize({ data: { items: [1, 2] } }), [1, 2]));
test('returns empty list for malformed payload', () => assert.deepEqual(normalize({ data: { oops: true } }), []));
test('handles direct arrays', () => assert.deepEqual(normalize([1]), [1]));
test('handles null and missing payloads', () => { assert.deepEqual(normalize(null), []); assert.deepEqual(normalize({}), []); });
