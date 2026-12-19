/**
 * Generates tokens/tokens.json from tokens/tokens.css.
 *
 * tokens.css is the source of truth. tokens.json mirrors it in a design-token shape ($value, $type,
 * $description) that Figma token plugins (Tokens Studio, Variables Import), Style Dictionary and
 * other tools can read, so colours and type match across the website, slides and print files.
 *
 * Run: npm run tokens     (writes tokens/tokens.json)
 * The test suite fails when tokens.json is out of date.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const cssPath = fileURLToPath(new URL('tokens/tokens.css', root));
const jsonPath = fileURLToPath(new URL('tokens/tokens.json', root));

const GROUPS = [
  ['color', (n) => /^(ink|ink-on-light|ink-soft|paper|surface|surface-hover|line|line-strong|accent|accent-hover|accent-strong|plum|inverse|on-inverse-soft|error|chart-1|orchid|dot|fill-.+)$/.test(n), 'color'],
  ['gradient', (n) => n === 'brand-gradient', 'gradient'],
  ['fontFamily', (n) => n.startsWith('font-'), 'fontFamily'],
  ['fontSize', (n) => n.startsWith('step-'), 'dimension'],
  ['space', (n) => n.startsWith('space-') || n === 'grid-gap' || n === 'tile-pad', 'dimension'],
  ['radius', (n) => n.startsWith('radius-'), 'dimension'],
  ['size', (n) => ['measure', 'page-max', 'gutter'].includes(n), 'dimension'],
  ['shadow', (n) => n.startsWith('shadow-'), 'shadow'],
  ['motion', (n) => ['ease', 'fast'].includes(n), 'motion']
];

const DECL = /^\s*--([\w-]+)\s*:\s*(.*?)\s*;\s*(?:\/\*\s*(.*?)\s*\*\/)?\s*$/;

function groupName(name) {
  const group = GROUPS.find(([, test]) => test(name));
  if (!group) throw new Error(`tokens.css: --${name} has no group. Add it to GROUPS in scripts/build-tokens.mjs.`);
  return group;
}

/** Strip the `step-` / `space-` / `fill-` ... prefix so tokens read as color.fill.pink, space.m and so on. */
function key(group, name) {
  const prefix = { fontSize: 'step-', space: 'space-', radius: 'radius-', fontFamily: 'font-' }[group];
  return prefix && name.startsWith(prefix) ? name.slice(prefix.length) : name;
}

export function buildTokens(css) {
  const rootBlock = css.match(/:root\s*\{([\s\S]*?)\n\}/);
  if (!rootBlock) throw new Error('tokens.css: no :root block found');

  const tokens = {
    $description: 'Calgary UX design tokens. Generated from tokens.css by scripts/build-tokens.mjs. Do not edit by hand.'
  };
  for (const line of rootBlock[1].split('\n')) {
    const m = line.match(DECL);
    if (!m) continue;
    const [, name, value, note] = m;
    const [group, , type] = groupName(name);
    tokens[group] ??= {};
    tokens[group][key(group, name)] = { $value: value, $type: type, ...(note ? { $description: note } : {}), $css: `--${name}` };
  }

  // Values that change with the screen width (page margin, section gap, tile padding, grid gap).
  const responsive = [];
  for (const m of css.matchAll(/@media \(min-width: ([\d.]+rem)\)\s*\{\s*:root\s*\{([^}]*)\}\s*\}/g)) {
    const overrides = {};
    for (const d of m[2].split(';')) {
      const [n, v] = d.split(':').map((s) => s?.trim());
      if (n?.startsWith('--') && v) overrides[n.slice(2)] = v;
    }
    responsive.push({ minWidth: m[1], overrides });
  }
  tokens.responsive = responsive;
  return tokens;
}

export function renderTokens() {
  return JSON.stringify(buildTokens(readFileSync(cssPath, 'utf8')), null, 2) + '\n';
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(jsonPath, renderTokens());
  console.log('Wrote tokens/tokens.json');
}
