// Parses the icon drawing syntax into node data.
//
// A drawing is a list of elements separated by ";". Each element starts with
// two letters: a role and a shape, then numbers (or path data), then an
// optional "@transform".
//   roles:  b body fill   a accent fill   s second fill   w light fill
//           l outer line  k inner line    d inner dot     D outer dot   h highlight
//   shapes: R rect x y w h r   C circle cx cy r   E ellipse cx cy rx ry
//           L polyline pts     G polygon pts      P path d
import { categories } from '../icons/index.mjs';

const r2 = (n) => +(+n).toFixed(2);

function parseEl(src) {
  let s = src.trim();
  let transform;
  const at = s.indexOf('@');
  if (at >= 0) { transform = s.slice(at + 1).trim(); s = s.slice(0, at).trim(); }
  const role = s[0], shape = s[1], rest = s.slice(2).trim();
  if (!'baswlkdDh'.includes(role)) throw new Error(`bad role in "${src}"`);
  const nums = () => rest.split(/[\s,]+/).map(Number);
  let node;
  switch (shape) {
    case 'R': { const [x, y, w, h, r = 0] = nums(); node = ['rect', { x, y, width: w, height: h, ...(r ? { rx: r } : {}) }]; break; }
    case 'C': { const [cx, cy, r] = nums(); node = ['circle', { cx, cy, r }]; break; }
    case 'E': { const [cx, cy, rx, ry] = nums(); node = ['ellipse', { cx, cy, rx, ry }]; break; }
    case 'L': node = ['polyline', { points: nums().map(r2).join(' ') }]; break;
    case 'G': node = ['polygon', { points: nums().map(r2).join(' ') }]; break;
    case 'P': node = ['path', { d: rest }]; break;
    default: throw new Error(`bad shape in "${src}"`);
  }
  for (const [k, v] of Object.entries(node[1])) if (typeof v === 'number' && Number.isNaN(v)) throw new Error(`NaN in "${src}"`);
  if (transform) node[1].transform = transform;
  node.push(role);
  return node;
}

// The white "shine" chip from the Chunk Chums coin, added to the first big body.
function autoHighlight(nodes) {
  const body = nodes.find((n) => 'bas'.includes(n[2]) && !n[1].transform);
  if (!body) return null;
  const [tag, a] = body;
  if (tag === 'rect' && a.width >= 8 && a.height >= 7) {
    const r = a.rx || 0;
    const x = a.x + Math.max(2.4, r * 0.55 + 1.6), y = a.y + 2.4;
    const len = Math.min(3.6, a.width * 0.26);
    if (r >= 3.5) return ['path', { d: `M${r2(a.x + 2.4)} ${r2(a.y + r + 0.6)}a${r2(r - 1)} ${r2(r - 1)} 0 0 1 ${r2(r - 1)} ${r2(-(r - 1))}` }, 'h'];
    return ['path', { d: `M${r2(x)} ${r2(y)}h${r2(len)}` }, 'h'];
  }
  if ((tag === 'circle' && a.r >= 5) || (tag === 'ellipse' && Math.min(a.rx, a.ry) >= 5)) {
    const rx = (a.r || a.rx) - 2.3, ry = (a.r || a.ry) - 2.3;
    const p = (deg) => [r2(a.cx + rx * Math.cos((deg * Math.PI) / 180)), r2(a.cy + ry * Math.sin((deg * Math.PI) / 180))];
    const [x1, y1] = p(195), [x2, y2] = p(240);
    return ['path', { d: `M${x1} ${y1}A${r2(rx)} ${r2(ry)} 0 0 1 ${x2} ${y2}` }, 'h'];
  }
  return null;
}

export function compile() {
  const icons = [];
  const seen = new Set();
  for (const [category, group] of Object.entries(categories)) {
    const defaults = group._ || {};
    for (const [name, entry] of Object.entries(group)) {
      if (name === '_') continue;
      if (seen.has(name)) throw new Error(`duplicate icon ${name}`);
      seen.add(name);
      const [tags, drawing, opts = {}] = entry;
      let nodes;
      try { nodes = drawing.split(';').filter((s) => s.trim()).map(parseEl); }
      catch (e) { throw new Error(`${name}: ${e.message}`); }
      if (!opts.nh && !nodes.some((n) => n[2] === 'h')) {
        const h = autoHighlight(nodes);
        if (h) {
          // place the highlight right after its body so later details sit on top
          const i = nodes.findIndex((n) => 'bas'.includes(n[2]) && !n[1].transform);
          nodes.splice(i + 1, 0, h);
        }
      }
      icons.push({
        name, category,
        tags: tags.split(/\s+/).filter(Boolean),
        anim: opts.anim || defaults.anim || 'pop',
        sound: opts.sound || defaults.sound || 'pop',
        nodes,
      });
    }
  }
  return icons.sort((a, b) => a.name.localeCompare(b.name));
}
