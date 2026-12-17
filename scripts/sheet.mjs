// Builds a contact sheet (HTML) of every icon in every variant, for review.
import { writeFileSync, mkdirSync } from 'node:fs';
import { compile } from './lib.mjs';
import { toSvg, VARIANTS } from '../packages/core/src/render.js';
import { CSS } from '../packages/core/src/motion.js';
const icons = compile();
const only = process.argv[2] ? process.argv[2].split(',') : null;
const list = only ? icons.filter((i) => only.includes(i.category)) : icons;
const variants = process.argv[3] ? process.argv[3].split(',') : VARIANTS;
const size = +(process.argv[4] || 40);
let html = `<!doctype html><meta charset=utf-8><style>${CSS}body{font:10px sans-serif;margin:8px;background:#fff;color:#1B1A3A}.g{display:grid;grid-template-columns:repeat(auto-fill,${size*variants.length+30}px);gap:6px}.c{border:1px solid #eee;padding:4px;text-align:center}.c span{display:block;white-space:nowrap;overflow:hidden}</style><div class=g>`;
for (const i of list) {
  html += `<div class=c>${variants.map((v) => toSvg(i, { variant: v, size })).join(' ')}<span>${i.name}</span></div>`;
}
mkdirSync('.tmp', { recursive: true });
writeFileSync('.tmp/sheet.html', html + '</div>');
console.log(list.length);
