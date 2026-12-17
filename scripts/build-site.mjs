// Builds the docs site into .site/ (deployed to GitHub Pages by CI).
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { toSvg } from '../packages/core/src/render.js';
import chumHead from '../packages/core/dist/icons/chum-head.js';
const root = new URL('..', import.meta.url).pathname;
const out = join(root, '.site');
rmSync(out, { recursive: true, force: true });
cpSync(join(root, 'site'), out, { recursive: true });
mkdirSync(join(out, 'lib'), { recursive: true });
const dist = join(root, 'packages/core/dist');
for (const f of ['chunkicons.esm.min.js', 'chunkicons.element.min.js', 'meta.json']) cpSync(join(dist, f), join(out, 'lib', f));
cpSync(join(dist, 'sprite'), join(out, 'lib/sprite'), { recursive: true });
writeFileSync(join(out, 'favicon.svg'), toSvg(chumHead, { cssVars: false, animated: false, color: '#1B1A3A' }));
console.log('site built in .site/');
