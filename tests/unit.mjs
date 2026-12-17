// Fast checks that need no browser: every icon renders in every style, the
// packages export what they promise, and the CLI works.
//   npm run build && npm test
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import * as CI from '../packages/core/dist/index.js';
import { icons } from '../packages/core/dist/all.js';

const meta = JSON.parse(readFileSync(new URL('../packages/core/dist/meta.json', import.meta.url)));
let n = 0;
for (const [name, icon] of Object.entries(icons)) {
  assert.equal(icon.name, name);
  assert.ok(CI.ANIMATIONS.includes(icon.anim), `${name} animation`);
  assert.ok(CI.SOUNDS.includes(icon.sound), `${name} sound`);
  assert.equal(CI[CI.camel(name)], icon, `${name} named export`);
  for (const variant of CI.VARIANTS) {
    for (const cssVars of [true, false]) {
      const svg = CI.toSvg(icon, { variant, cssVars, title: 'x' });
      assert.ok(!/NaN|undefined|null/.test(svg), `${name} ${variant} has a bad value`);
      assert.match(svg, /^<svg [^>]*viewBox="0 0 24 24"[^>]*>.*<\/svg>$/s);
      if (!cssVars) assert.ok(!svg.includes('var('), `${name} file svg uses css vars`);
      n++;
    }
  }
}
assert.equal(meta.count, Object.keys(icons).length);
assert.ok(meta.count >= 300, 'at least 300 icons');

// options reach the output
const s = CI.toSvg(CI.bell, { size: 40, strokeWidth: 3, color: 'red', fill: 'blue', animation: 'spin', trigger: 'tap', class: 'x' });
for (const bit of ['width="40"', 'stroke-width="3"', 'color:red', '--cc-fill:blue', 'data-anim="spin"', 'data-trigger="tap"', 'class="cc-icon cc-bell x"', 'aria-hidden="true"']) assert.ok(s.includes(bit), bit);
assert.ok(!CI.toSvg(CI.bell, { animated: false }).includes('cc-g'));

// framework packages list one component per icon
for (const fw of ['react', 'vue', 'svelte']) {
  const files = readdirSync(new URL(`../packages/${fw}/dist/icons/`, import.meta.url));
  assert.equal(files.length, meta.count, `${fw} component count`);
  const idx = readFileSync(new URL(`../packages/${fw}/dist/index.js`, import.meta.url), 'utf8');
  assert.ok(idx.includes('BellIcon') && idx.includes('ChumHeadIcon'), `${fw} index exports`);
}

// CLI
const cli = (...a) => execFileSync('node', [new URL('../packages/core/bin/chunkicons.mjs', import.meta.url).pathname, ...a]).toString();
assert.match(cli('svg', 'bell', '--variant', 'solid'), /^<svg/);
assert.match(cli('search', 'chum'), /chum-head/);
assert.match(cli(), /blocky icons/);

console.log(`ok: ${meta.count} icons, ${n} renders checked, packages and CLI fine`);
