import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../native/web-final.html', import.meta.url), 'utf8');
const start = source.indexOf('function mergeGroupProfiles18(');
const end = source.indexOf('function mj22Merge(', start);
const merge = vm.runInNewContext(source.slice(start, end) + '\nmergeGroupProfiles18', { id: () => 'fresh-id' });
const profile = { id: 'p1', name: 'Test', cas: '', form: '', detail: '', note: '' };

test('a same-name group with an empty local preset gets the incoming profiles', () => {
  assert.deepEqual([...merge([], [profile])], [profile]);
});

test('equivalent profiles with different IDs are idempotent', () => {
  assert.deepEqual([...merge([profile], [{ ...profile, id: 'copy-id' }])], [profile]);
});

test('different profiles and ID collisions preserve both variants', () => {
  const variant = { ...profile, detail: 'Different form detail' };
  const variants = [...merge([profile], [variant])];
  assert.deepEqual(JSON.parse(JSON.stringify(variants)), [profile, { ...variant, id: 'fresh-id' }]);
  assert.deepEqual([...merge(variants, [variant])], variants);
  assert.equal(profile.detail, '');
});
