// Chunk Icons core renderer. Framework-agnostic: turns icon data into
// [tag, attrs] pairs for a chosen variant. Every framework package uses this.

export const VARIANTS = ['chunky', 'outline', 'duotone', 'solid'];

export const COLORS = {
  ink: '#1B1A3A',
  fill: '#FFD23F',
  accent: '#F27B2A',
  second: '#2E8FE0',
  light: '#FFFFFF',
};

// CSS custom properties let people re-theme every icon from CSS.
const V = {
  fill: `var(--cc-fill, ${COLORS.fill})`,
  accent: `var(--cc-accent, ${COLORS.accent})`,
  second: `var(--cc-second, ${COLORS.second})`,
  light: `var(--cc-light, ${COLORS.light})`,
  knock: `var(--cc-knock, ${COLORS.light})`,
};
const HEX = { fill: COLORS.fill, accent: COLORS.accent, second: COLORS.second, light: COLORS.light, knock: COLORS.light };

/**
 * Node roles (set in icon data):
 *  b body (main fill)   a accent fill   s second fill   w light fill
 *  l outer line         k inner line    d inner dot     D outer dot
 *  h highlight chip (chunky only)
 */
export function nodesFor(icon, variant = 'chunky', { cssVars = true } = {}) {
  const c = cssVars ? V : HEX;
  const out = [];
  // an icon drawn only with light fills (egg, snowball) is filled solid in "solid"
  const lightOnly = !icon.nodes.some((n) => 'bas'.includes(n[2]));
  for (const [tag, geo, role] of icon.nodes) {
    const a = { ...geo };
    const paint = (prop, val) => { a.style = { ...(a.style || {}), [prop]: val }; };
    switch (variant) {
      case 'outline':
        if (role === 'h') continue;
        if (role === 'd' || role === 'D') { paint('fill', 'currentColor'); a.stroke = 'none'; }
        break;
      case 'duotone':
        if (role === 'h') continue;
        if (role === 'b' || role === 'a' || role === 's') { a.fill = 'currentColor'; a['fill-opacity'] = role === 'b' ? 0.22 : 0.4; }
        if (role === 'd' || role === 'D') { a.fill = 'currentColor'; a.stroke = 'none'; }
        break;
      case 'solid':
        if (role === 'h') continue;
        if (role === 'b' || role === 'a' || role === 's') a.fill = 'currentColor';
        else if (role === 'w') { if (lightOnly) a.fill = 'currentColor'; else paint('fill', c.knock); }
        else if (role === 'k') paint('stroke', c.knock);
        else if (role === 'd') { paint('fill', c.knock); a.stroke = 'none'; }
        else if (role === 'D') { a.fill = 'currentColor'; a.stroke = 'none'; }
        break;
      default: // chunky
        if (role === 'b') paint('fill', c.fill);
        else if (role === 'a') paint('fill', c.accent);
        else if (role === 's') paint('fill', c.second);
        else if (role === 'w') paint('fill', c.light);
        else if (role === 'd' || role === 'D') { a.fill = 'currentColor'; a.stroke = 'none'; }
        else if (role === 'h') { paint('stroke', c.light); a['stroke-width'] = 1.5; a.opacity = 0.9; }
    }
    out.push([tag, a]);
  }
  return out;
}

export function rootAttrs({ size = 24, strokeWidth = 2 } = {}) {
  return {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': strokeWidth,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  };
}

export function styleToString(style) {
  return Object.entries(style).map(([k, v]) => `${k}:${v}`).join(';');
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function attrString(a) {
  return Object.entries(a)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => ` ${k}="${esc(k === 'style' && typeof v === 'object' ? styleToString(v) : v)}"`)
    .join('');
}

/**
 * Work out the root attributes and child nodes for an icon. Every framework
 * package renders this, so they all behave the same.
 * Options: size, variant, strokeWidth, color, fill, accent, second, class,
 * title, animated (default true), animation, trigger ('hover' | 'tap' | 'loop' | 'none'),
 * cssVars (false gives plain hex colours, for files).
 * @returns {{ attrs: object, nodes: Array<[string, object]>, title?: string }}
 */
export function buildSvg(icon, opts = {}) {
  if (!icon || !icon.nodes) throw new Error('chunkicons: missing icon data');
  const { variant = 'chunky', title, cssVars = true, animated = true } = opts;
  const attrs = rootAttrs(opts);
  const cls = [];
  if (animated) {
    cls.push('cc-icon', `cc-${icon.name}`);
    attrs['data-anim'] = opts.animation || icon.anim;
    attrs['data-trigger'] = opts.trigger || 'hover';
  }
  if (opts.class) cls.push(opts.class);
  if (cls.length) attrs.class = cls.join(' ');
  if (title) attrs.role = 'img'; else attrs['aria-hidden'] = 'true';
  const style = themeStyle(opts);
  if (Object.keys(style).length) attrs.style = style;
  return { attrs, nodes: nodesFor(icon, variant, { cssVars }), title, animated };
}

/**
 * Render an icon to an SVG string. Takes the same options as buildSvg.
 * @example toSvg(bell, { variant: 'solid', size: 32 })
 */
export function toSvg(icon, opts = {}) {
  const { attrs, nodes, title, animated } = buildSvg(icon, opts);
  const kids = nodes.map(([tag, a]) => `<${tag}${attrString(a)}/>`).join('');
  const t = title ? `<title>${esc(title)}</title>` : '';
  const inner = animated ? `<g class="cc-g">${kids}</g>` : kids;
  return `<svg${attrString(attrs)}>${t}${inner}</svg>`;
}

export function themeStyle({ color, fill, accent, second } = {}) {
  const s = {};
  if (color) s.color = color;
  if (fill) s['--cc-fill'] = fill;
  if (accent) s['--cc-accent'] = accent;
  if (second) s['--cc-second'] = second;
  return s;
}

/** Convert "kebab-case" to "PascalCase" (component names). */
export function pascal(name) {
  return name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
}
/** Convert "kebab-case" to "camelCase" (data export names). */
export function camel(name) {
  const p = pascal(name);
  return /^[0-9]/.test(p) ? 'i' + p : p[0].toLowerCase() + p.slice(1);
}
