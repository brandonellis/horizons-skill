import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const assets = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
// Comments are stripped so a note above a rule is not read as part of its selector.
const read = name => readFileSync(join(assets, name), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
// The body of one `@media (...max-width: Npx)` block.
const block = (css, width) => {
  const start = css.search(new RegExp(`@media[^{]*max-width:\\s*${width}px[^{]*\\{`));
  assert.notEqual(start, -1, `no max-width: ${width}px block`);
  let depth = 0, open = css.indexOf('{', start);
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i);
  }
  throw new Error('unclosed media block');
};
const rule = (css, selector) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(m => m[1].trim().split(/\s*,\s*/).includes(selector)).map(m => m[2]).join(' ');

// At 390px a 16rem basis on the brand left no room for the theme control, which dropped to a row of its own.
test('below 860px the title shares its row with the theme control', () => {
  const shell = read('progress-shell.css');
  assert.match(rule(block(shell, 860), '.rm-brand'), /flex:\s*1 1 0\b/, 'the brand must be able to shrink beside the control');
  assert.match(rule(block(shell, 860), '.rm-mast .view-tabs'), /order:\s*3[\s\S]*width:\s*100%/, 'the tabs take the row below');
  assert.match(rule(shell.replace(/@media[\s\S]*$/, ''), '.rm-mast > [data-theme-toggle]'), /margin-left:\s*auto/);
});

// A scrolling rail cut the fourth tab off with no sign that more existed.
test('on a phone every tab stays visible: tighter first, then a second line', () => {
  const phone = block(read('progress-shell.css'), 540);
  assert.match(rule(phone, '.roadmap-shell .view-tabs'), /flex-wrap:\s*wrap/);
  assert.match(rule(phone, '.roadmap-shell .view-tabs'), /overflow-x:\s*visible/);
  assert.match(rule(phone, '.roadmap-shell .view-tabs a'), /padding-inline:\s*8px/);
  assert.match(rule(phone, '.rm-brand h1'), /white-space:\s*normal/, 'a long title wraps on a phone instead of running under the control');
});

// A later stylesheet with a more specific selector silently restored the wider tabs.
test('no other stylesheet widens the phone tabs again', () => {
  const overview = rule(block(read('stakeholder-overview.css'), 600), '.roadmap-shell .rm-mast .view-tabs a');
  assert.match(overview, /min-height:\s*44px/, 'tabs stay a full tap target');
  assert.match(overview, /padding:\s*8px\s*(;|$)/, 'inline padding must stay 8px so four tabs fit at 390px');
});
