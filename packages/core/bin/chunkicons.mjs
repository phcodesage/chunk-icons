#!/usr/bin/env node
// chunkicons CLI
//   npx chunkicons search <words>          find icons by name or tag
//   npx chunkicons list [category]         list icon names
//   npx chunkicons svg <name> [options]    print one SVG
//   npx chunkicons add <names...> [options] write SVG files into a folder
// Options: --variant chunky|outline|duotone|solid  --size 24  --out ./icons
//          --color #1B1A3A  --fill #FFD23F  --accent #F27B2A  --second #2E8FE0
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const meta = JSON.parse(readFileSync(join(here, '../dist/meta.json'), 'utf8'));
const { toSvg, VARIANTS } = await import('../src/render.js');

const args = process.argv.slice(2);
const opts = {};
const pos = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) {
    const [k, v] = a.slice(2).split('=');
    opts[k] = v !== undefined ? v : args[++i];
  } else pos.push(a);
}
const [cmd, ...rest] = pos;

const find = (name) => meta.icons.find((m) => m.name === name);
async function load(name) {
  const m = find(name);
  if (!m) {
    const near = meta.icons.filter((x) => x.name.includes(name) || x.tags.some((t) => t.includes(name))).slice(0, 6).map((x) => x.name);
    throw new Error(`No icon called "${name}".${near.length ? ' Try: ' + near.join(', ') : ''}`);
  }
  return (await import(`../dist/icons/${name}.js`)).default;
}
function svgOpts() {
  if (opts.variant && !VARIANTS.includes(opts.variant)) throw new Error(`variant must be one of ${VARIANTS.join(', ')}`);
  return { variant: opts.variant, size: opts.size, color: opts.color || '#1B1A3A', fill: opts.fill, accent: opts.accent, second: opts.second, cssVars: false, animated: false };
}

try {
  if (cmd === 'search') {
    const q = rest.join(' ').toLowerCase().split(/\s+/).filter(Boolean);
    const hits = meta.icons.filter((m) => q.every((w) => m.name.includes(w) || m.tags.some((t) => t.includes(w)) || m.category.includes(w)));
    for (const h of hits) console.log(`${h.name.padEnd(22)} ${h.category}`);
    if (!hits.length) console.log('No icons found.');
  } else if (cmd === 'list') {
    const list = rest[0] ? meta.icons.filter((m) => m.category === rest[0]) : meta.icons;
    console.log(list.map((m) => m.name).join('\n'));
  } else if (cmd === 'svg') {
    if (!rest[0]) throw new Error('Usage: chunkicons svg <name>');
    process.stdout.write(toSvg(await load(rest[0]), svgOpts()) + '\n');
  } else if (cmd === 'add') {
    if (!rest.length) throw new Error('Usage: chunkicons add <names...> [--out ./icons]');
    const out = opts.out || './icons';
    mkdirSync(out, { recursive: true });
    for (const name of rest) {
      writeFileSync(join(out, `${name}.svg`), toSvg(await load(name), svgOpts()) + '\n');
      console.log(`added ${join(out, name + '.svg')}`);
    }
  } else {
    console.log(`Chunk Icons ${meta.version}: ${meta.icons.length} blocky icons in ${VARIANTS.length} styles.

  chunkicons search <words>
  chunkicons list [category]
  chunkicons svg <name> [--variant solid] [--size 32]
  chunkicons add <names...> [--out ./icons] [--variant outline]

Categories: ${meta.categories.join(', ')}`);
  }
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
