// End-to-end test: pack every package like npm would publish it, install the
// tarballs into a fresh Vite app per framework, build it (browser and SSR),
// then load it in headless Chrome and check icons render and animate.
//
//   npm run build && npm run test:e2e
//   CHROME_PATH=/path/to/chrome npm run test:e2e   (if Chrome isn't found)
//   npm run test:e2e -- react vue                   (only some frameworks)
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, writeFileSync, readdirSync, readFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, extname } from 'node:path';
import puppeteer from 'puppeteer-core';

const root = new URL('..', import.meta.url).pathname;
const work = join(root, '.tmp/e2e');
const only = process.argv.slice(2);
const FW = ['react', 'vue', 'svelte', 'vanilla'].filter((f) => !only.length || only.includes(f));
const DEPS = {
  react: { react: '^19', 'react-dom': '^19', '@vitejs/plugin-react': '^4' },
  vue: { vue: '^3.5', '@vitejs/plugin-vue': '^5' },
  svelte: { svelte: '^5', '@sveltejs/vite-plugin-svelte': '^5' },
  vanilla: {},
};
const PKG = { react: '@chunkicons/react', vue: '@chunkicons/vue', svelte: '@chunkicons/svelte' };
const sh = (cmd, cwd) => execSync(cmd, { cwd, stdio: ['ignore', 'pipe', 'pipe'] }).toString();

function chromePath() {
  const list = [process.env.CHROME_PATH, '/tmp/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];
  const p = list.find((x) => x && existsSync(x));
  if (!p) throw new Error('Chrome not found. Set CHROME_PATH.');
  return p;
}

function serve(dir) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
  return new Promise((ok) => {
    const s = createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/favicon.ico') { res.writeHead(204); return res.end(); } // full Chrome asks for one
      if (p.endsWith('/')) p += 'index.html';
      const f = join(dir, p);
      if (!existsSync(f)) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' });
      res.end(readFileSync(f));
    }).listen(0, () => ok(s));
  });
}

// 1. pack
rmSync(work, { recursive: true, force: true });
mkdirSync(join(work, 'packs'), { recursive: true });
const packs = {};
for (const p of ['core', 'react', 'vue', 'svelte']) {
  const out = sh(`npm pack --silent --pack-destination ${join(work, 'packs')}`, join(root, 'packages', p)).trim().split('\n').pop();
  packs[p === 'core' ? 'chunkicons' : `@chunkicons/${p}`] = 'file:' + join(work, 'packs', out);
}
console.log('packed', Object.keys(packs).join(', '));

const browser = await puppeteer.launch({
  executablePath: chromePath(), headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--no-zygote', '--single-process', '--autoplay-policy=no-user-gesture-required'],
  defaultViewport: { width: 640, height: 240 },
});

async function check(url, name) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(url, { waitUntil: 'networkidle0' });
  await page.waitForSelector('svg.cc-icon');
  const r = await page.evaluate(() => {
    const icons = [...document.querySelectorAll('svg.cc-icon')];
    const first = document.querySelector('#first svg, svg#first');
    const fills = icons.flatMap((s) => [...s.querySelectorAll('*')].map((n) => getComputedStyle(n).fill));
    const titled = document.querySelector('svg[role=img] title');
    return {
      count: icons.length,
      firstSize: first && first.getAttribute('width'),
      yellow: fills.includes('rgb(255, 210, 63)'),
      green: fills.includes('rgb(0, 255, 0)'),
      title: titled && titled.textContent,
      ref: window.__refTag,
      ariaHidden: icons.filter((s) => s.getAttribute('aria-hidden') === 'true').length,
    };
  });
  await page.hover('#btn');
  await new Promise((x) => setTimeout(x, 120));
  r.hoverAnim = await page.evaluate(() => getComputedStyle(document.querySelector('#btn .cc-g')).animationName);
  await page.mouse.move(0, 0);
  const tap = (await page.$('#tap svg')) || (await page.$('svg#tap'));
  const box = await tap.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  r.tapPlays = await page.evaluate(() => (document.querySelector('#tap svg') || document.querySelector('svg#tap')).classList.contains('cc-play'));
  await page.screenshot({ path: join(work, `${name}.png`) });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.hover('#btn');
  r.reducedMotion = await page.evaluate(() => getComputedStyle(document.querySelector('#btn .cc-g')).animationName);
  await page.close();
  r.errors = errors;
  const fails = [];
  if (r.count < 8) fails.push(`only ${r.count} icons`);
  if (r.firstSize !== '48') fails.push(`size prop ignored (${r.firstSize})`);
  if (!r.yellow) fails.push('chunky yellow fill missing');
  if (!r.green) fails.push('custom fill colour missing');
  if (r.title !== 'Chum') fails.push('title missing');
  if (r.ref !== 'svg') fails.push(`ref is ${r.ref}`);
  if (!/^cc-/.test(r.hoverAnim)) fails.push(`hover did not animate (${r.hoverAnim})`);
  if (!r.tapPlays) fails.push('tap did not replay');
  if (r.reducedMotion !== 'none') fails.push('reduced motion not respected');
  if (errors.length) fails.push('console errors: ' + errors.join(' | '));
  return { r, fails };
}

const results = [];
for (const fw of FW) {
  const dir = join(work, fw);
  cpSync(join(root, 'tests/apps', fw), dir, { recursive: true });
  const deps = { chunkicons: packs.chunkicons, ...(PKG[fw] ? { [PKG[fw]]: packs[PKG[fw]] } : {}), ...DEPS[fw], vite: '^6' };
  // let the framework package resolve the packed core, not the registry
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: `e2e-${fw}`, private: true, type: 'module', dependencies: deps, overrides: { chunkicons: packs.chunkicons } }, null, 2));
  const res = { fw, fails: [] };
  try {
    sh('npm install --no-audit --no-fund --loglevel=error', dir);
    sh('npx vite build --logLevel error', dir);
    sh('npx vite build --ssr src/ssr.js --outDir dist-ssr --logLevel error', dir);
    const html = await (await import(join(dir, 'dist-ssr/ssr.js'))).render();
    if (!/<svg[^>]*cc-icon/.test(html)) res.fails.push('SSR output has no icon');
    res.ssr = html.length;
    const js = readdirSync(join(dir, 'dist/assets')).filter((f) => f.endsWith('.js')).map((f) => readFileSync(join(dir, 'dist/assets', f), 'utf8')).join('');
    res.kb = +(js.length / 1024).toFixed(1);
    // tree-shaking: an icon the app never imports must not be in the bundle
    if (fw !== 'vanilla' && /name["']?:\s*["']wrench["']/.test(js)) res.fails.push('unused icons were bundled');
    const server = await serve(join(dir, 'dist'));
    const { r, fails } = await check(`http://localhost:${server.address().port}/`, fw);
    server.close();
    res.fails.push(...fails);
    res.r = r;
  } catch (e) {
    res.fails.push(String(e.stderr || e.message).slice(0, 1500));
  }
  results.push(res);
  console.log(`${res.fails.length ? 'FAIL' : 'ok  '} ${fw.padEnd(8)} ${res.kb ?? '?'} KB js, SSR ${res.ssr ? 'ok' : 'no'}${res.fails.length ? '\n     ' + res.fails.join('\n     ') : ''}`);
}

if (!only.length || only.includes('cdn')) {
  const dir = join(work, 'cdn');
  mkdirSync(dir, { recursive: true });
  cpSync(join(root, 'tests/apps/vanilla/cdn.html'), join(dir, 'index.html'));
  cpSync(join(root, 'packages/core/dist/chunkicons.element.min.js'), join(dir, 'chunkicons.element.min.js'));
  const server = await serve(dir);
  const { fails } = await check(`http://localhost:${server.address().port}/`, 'cdn');
  server.close();
  results.push({ fw: 'cdn', fails });
  console.log(`${fails.length ? 'FAIL' : 'ok  '} cdn script tag${fails.length ? '\n     ' + fails.join('\n     ') : ''}`);
}

await browser.close();
const failed = results.filter((r) => r.fails.length);
console.log(failed.length ? `\n${failed.length} failed` : `\nall ${results.length} passed`);
process.exit(failed.length ? 1 : 0);
