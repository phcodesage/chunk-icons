import * as CI from './lib/chunkicons.esm.min.js';
const { toSvg, injectStyles, attach, setSoundEnabled, pascal, camel, VARIANTS } = CI;
const meta = await (await fetch('./lib/meta.json')).json();
const byName = Object.fromEntries(meta.icons.map((m) => [m.name, CI[camel(m.name)]]));
injectStyles();

const $ = (id) => document.getElementById(id);
const DEF = { ink: '#1B1A3A', fill: '#FFD23F', accent: '#F27B2A', second: '#2E8FE0' };
const state = { q: '', cat: 'all', variant: 'chunky', size: 32 };
const colors = () => ({ color: $('ink').value, fill: $('fill').value, accent: $('accent').value, second: $('second').value });
const changed = () => Object.fromEntries(Object.entries(colors()).filter(([k, v]) => v.toLowerCase() !== DEF[k === 'color' ? 'ink' : k].toLowerCase()));

$('count').textContent = `${meta.count} icons`;
$('logo').innerHTML = toSvg(byName['chum-head'], { size: 32, trigger: 'loop', animation: 'float' });
document.title = `Chunk Icons: ${meta.count} free animated blocky icons`;

const hero = ['chum-head', 'lucky-block', 'coin', 'snowman', 'heart-pixel', 'rocket', 'bell', 'reindeer'];
$('hero').innerHTML = hero.filter((n) => byName[n]).map((n) => `<span class="cc-trigger" title="${n}">${toSvg(byName[n], { size: 44 })}</span>`).join('');
$('hero').querySelectorAll('svg').forEach((s, i) => attach(s, { iconSound: byName[hero[i]].sound }));

$('variants').innerHTML = VARIANTS.map((v) => `<button data-v="${v}" aria-pressed="${v === state.variant}">${v}</button>`).join('');
$('variants').onclick = (e) => { const v = e.target.dataset.v; if (!v) return; state.variant = v; $('variants').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); render(); };

$('cats').innerHTML = ['all', ...meta.categories].map((c) => `<button data-c="${c}" aria-pressed="${c === 'all'}">${c}</button>`).join('');
$('cats').onclick = (e) => { const c = e.target.dataset.c; if (!c) return; state.cat = c; $('cats').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === c)); render(); };

let t;
$('q').oninput = () => { clearTimeout(t); t = setTimeout(() => { state.q = $('q').value.trim().toLowerCase(); render(); }, 80); };
$('size').oninput = () => { state.size = +$('size').value; render(); };
['ink', 'fill', 'accent', 'second'].forEach((k) => { $(k).oninput = render; });
$('sound').onchange = () => setSoundEnabled($('sound').checked);
$('reset').onclick = () => { for (const k in DEF) $(k).value = DEF[k]; $('size').value = 32; state.size = 32; render(); };

const offs = [];
function render() {
  offs.splice(0).forEach((f) => f());
  const words = state.q.split(/\s+/).filter(Boolean);
  const list = meta.icons.filter((m) => (state.cat === 'all' || m.category === state.cat) && words.every((w) => m.name.includes(w) || m.tags.some((x) => x.includes(w))));
  const o = { variant: state.variant, size: state.size, ...colors() };
  $('grid').innerHTML = list.map((m) => `<button class="cell" data-n="${m.name}">${toSvg(byName[m.name], o)}<small>${m.name}</small></button>`).join('');
  $('grid').querySelectorAll('.cell').forEach((c) => offs.push(attach(c.querySelector('svg'), { iconSound: byName[c.dataset.n].sound })));
  $('empty').hidden = list.length > 0;
}
render();

// ------------------------------------------------------------- code samples
function attrs(fmt) {
  const parts = [];
  if (state.variant !== 'chunky') parts.push(['variant', state.variant]);
  if (state.size !== 24 && state.size !== 32) parts.push(['size', state.size]);
  for (const [k, v] of Object.entries(changed())) parts.push([k, v]);
  return parts.map(([k, v]) => (typeof v === 'number' && fmt !== 'html' ? (fmt === 'vue' ? ` :${k}="${v}"` : ` ${k}={${v}}`) : ` ${k}="${v}"`)).join('');
}
const snippets = {
  React: (n) => `import { ${pascal(n)}Icon } from '@chunkicons/react';\n\n<${pascal(n)}Icon${attrs('jsx')} />`,
  Vue: (n) => `<script setup>\nimport { ${pascal(n)}Icon } from '@chunkicons/vue';\n</script>\n\n<${pascal(n)}Icon${attrs('vue')} />`,
  Svelte: (n) => `<script>\n  import { ${pascal(n)}Icon } from '@chunkicons/svelte';\n</script>\n\n<${pascal(n)}Icon${attrs('jsx')} />`,
  HTML: (n) => `<script src="https://unpkg.com/chunkicons/dist/chunkicons.element.min.js"></script>\n\n<chunk-icon name="${n}"${attrs('html')}></chunk-icon>`,
  JS: (n) => `import { ${camel(n)}, toSvg } from 'chunkicons';\n\nel.innerHTML = toSvg(${camel(n)}${state.variant !== 'chunky' ? `, { variant: '${state.variant}' }` : ''});`,
  SVG: (n) => fileSvg(n),
  CLI: (n) => `npx chunkicons add ${n}${state.variant !== 'chunky' ? ` --variant ${state.variant}` : ''} --out ./icons`,
};
const fileSvg = (n) => toSvg(byName[n], { variant: state.variant, cssVars: false, animated: false, ...colors() });

function tabs(el, names, current, onPick) {
  el.innerHTML = names.map((x) => `<button data-t="${x}" aria-pressed="${x === current}">${x}</button>`).join('');
  el.onclick = (e) => { const x = e.target.dataset.t; if (!x) return; el.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === x)); onPick(x); };
}
let tab = 'React', open = null;
$('grid').onclick = (e) => {
  const c = e.target.closest('.cell'); if (!c) return;
  open = c.dataset.n;
  const m = meta.icons.find((x) => x.name === open);
  $('dname').textContent = open;
  $('dmeta').textContent = `${m.category} · ${m.anim} animation · ${m.sound} sound · ${m.tags.join(', ')}`;
  $('dprev').innerHTML = toSvg(byName[open], { variant: state.variant, size: 64, ...colors(), trigger: 'tap' });
  const s = $('dprev').querySelector('svg'); attach(s, { iconSound: m.sound }); CI.replay(s);
  tabs($('dtabs'), Object.keys(snippets), tab, (x) => { tab = x; $('dcode').textContent = snippets[x](open); });
  $('dcode').textContent = snippets[tab](open);
  $('dlg').showModal();
};
$('dclose').onclick = () => $('dlg').close();
$('dlg').onclick = (e) => { if (e.target === $('dlg')) $('dlg').close(); };
$('dl').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([fileSvg(open)], { type: 'image/svg+xml' }));
  a.download = `${open}.svg`; a.click(); URL.revokeObjectURL(a.href);
};

const install = {
  React: 'npm i @chunkicons/react\n\nimport { BellIcon } from \'@chunkicons/react\';\n\n<BellIcon />\n<BellIcon variant="solid" size={32} trigger="tap" sound />',
  Vue: 'npm i @chunkicons/vue\n\n<script setup>\nimport { BellIcon } from \'@chunkicons/vue\';\n</script>\n\n<BellIcon variant="outline" :size="32" />',
  Svelte: 'npm i @chunkicons/svelte\n\n<script>\n  import { BellIcon } from \'@chunkicons/svelte\';\n</script>\n\n<BellIcon variant="duotone" size={32} />',
  'Web component': 'npm i chunkicons\n\nimport \'chunkicons/element\';\n\n<chunk-icon name="bell" variant="solid" size="32"></chunk-icon>\n\nOr with no build step:\n<script src="https://unpkg.com/chunkicons/dist/chunkicons.element.min.js"></script>',
  'Plain SVG': 'npm i chunkicons\n\nimport { bell, toSvg } from \'chunkicons\';\nel.innerHTML = toSvg(bell, { size: 32 });\n\nStatic files: chunkicons/svg/<style>/<name>.svg\nSprite: chunkicons/sprite/<style>.svg  (<svg><use href="sprite.svg#cc-bell"/></svg>)',
  CLI: 'npx chunkicons search coin\nnpx chunkicons add bell home --variant outline --out ./icons\nnpx chunkicons svg chum-head > chum.svg',
};
tabs($('itabs'), Object.keys(install), 'React', (x) => { $('icode').textContent = install[x]; });
$('icode').textContent = install.React;

document.addEventListener('click', async (e) => {
  const id = e.target.dataset && e.target.dataset.copy; if (!id) return;
  try { await navigator.clipboard.writeText($(id).textContent); toast('Copied'); } catch { toast('Select the code and copy it'); }
});
function toast(msg) { const el = $('toast'); el.textContent = msg; el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 1400); }
document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement !== $('q')) { e.preventDefault(); $('q').focus(); } });
