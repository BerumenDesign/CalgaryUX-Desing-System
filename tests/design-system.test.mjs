import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { renderTokens, buildTokens } from '../scripts/build-tokens.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(root, p), 'utf8');

test('tokens.json is up to date with tokens.css (run `npm run tokens`)', () => {
  assert.equal(read('tokens/tokens.json'), renderTokens());
});

test('every token has a group, a value and a CSS name', () => {
  const tokens = buildTokens(read('tokens/tokens.css'));
  const flat = Object.entries(tokens)
    .filter(([k]) => !k.startsWith('$') && k !== 'responsive')
    .flatMap(([, g]) => Object.values(g));
  assert.ok(flat.length > 50, 'expected the full token set');
  for (const t of flat) {
    assert.ok(t.$value && t.$type && t.$css.startsWith('--'), JSON.stringify(t));
  }
  assert.deepEqual(tokens.responsive.map((r) => r.minWidth), ['40rem', '64rem']);
});

test('every colour token that is a hex value is a valid 6-digit hex', () => {
  const { color } = buildTokens(read('tokens/tokens.css'));
  for (const [name, t] of Object.entries(color)) {
    if (t.$value.startsWith('#')) assert.match(t.$value, /^#[0-9a-f]{6}$/i, name);
  }
});

test('local files referenced from the CSS exist', () => {
  for (const file of ['css/base.css', 'css/components.css', 'css/index.css']) {
    for (const m of read(file).matchAll(/url\(['"]?(\.\.?\/[^'")]+)['"]?\)/g)) {
      const target = join(root, 'css', m[1]);
      assert.ok(existsSync(target), `${file} references missing ${m[1]}`);
    }
  }
});

test('the CSS imports resolve', () => {
  for (const m of read('css/index.css').matchAll(/@import '([^']+)'/g)) {
    assert.ok(existsSync(join(root, 'css', m[1])), `missing ${m[1]}`);
  }
});

test('brand assets are present', () => {
  const brand = readdirSync(join(root, 'assets/brand'));
  for (const f of ['calgary-ux-mark.svg', 'calgary-ux-mark.png', 'calgary-ux-logo-white.svg']) {
    assert.ok(brand.includes(f), `missing assets/brand/${f}`);
  }
});

test('no em dashes in the CSS or docs (house style)', () => {
  for (const f of ['README.md', 'css/base.css', 'css/components.css', 'tokens/tokens.css']) {
    assert.ok(!read(f).includes('—'), `${f} contains an em dash`);
  }
});
