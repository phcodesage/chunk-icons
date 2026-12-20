# Chunk Icons

Free, open-source animated icons in the blocky **Chunk Chums** style. 800+ icons, four styles, spring motion on hover or tap, optional tiny sounds, and packages for React, Vue, Svelte, web components and plain SVG.

![Chunk Icons preview](docs/preview.png)

- **Blocky and friendly.** Thick round lines, chunky rounded shapes and a little white shine, drawn on a 24px grid.
- **Four styles.** `chunky` (full colour, the default), `outline`, `duotone` and `solid`.
- **Spring motion.** Each icon has its own animation (jiggle, bounce, ring, pop, spin and more). It plays on hover, or when a button that holds the icon is hovered. Tap, loop and still modes too.
- **Optional sounds.** Nine little synthesised sounds (pop, boing, coin and more). No audio files, and off until you switch them on.
- **Accessible.** Hidden from screen readers unless you give a `title`. Motion stops for people who ask their device for reduced motion.
- **Small.** Every icon is its own module, so your bundle only gets the icons you import. The whole set is about 26 KB gzipped.
- **MIT licensed.** Use it in anything, paid projects included.

## Install

| Where | Package |
| --- | --- |
| React | `npm i @chunkicons/react` |
| Vue 3 | `npm i @chunkicons/vue` |
| Svelte | `npm i @chunkicons/svelte` |
| Web component, plain JS, SVG files, CLI | `npm i chunkicons` |

### React

```jsx
import { BellIcon, ChumHeadIcon } from '@chunkicons/react';

<BellIcon />
<BellIcon variant="solid" size={32} />
<button><ChumHeadIcon /> Play</button>   {/* hovering the button plays the icon */}
<BellIcon trigger="tap" sound />
```

Each icon is exported twice, as `BellIcon` and `Bell`. Components forward refs to the `<svg>` and pass any other props through. They work with server rendering, and the files carry `"use client"` for the Next.js App Router.

### Vue

```vue
<script setup>
import { BellIcon } from '@chunkicons/vue';
</script>

<template>
  <BellIcon variant="outline" :size="32" />
</template>
```

### Svelte

```svelte
<script>
  import { BellIcon } from '@chunkicons/svelte';
</script>

<BellIcon variant="duotone" size={32} />
```

### Web component (any framework, or none)

```html
<script src="https://unpkg.com/chunkicons/dist/chunkicons.element.min.js"></script>

<chunk-icon name="bell"></chunk-icon>
<chunk-icon name="chum-head" variant="solid" size="32" label="Chum"></chunk-icon>
```

With a bundler, `import 'chunkicons/element'` registers every icon. To keep the bundle small, register only what you use:

```js
import { register, define } from 'chunkicons/element-core';
import { bell, home } from 'chunkicons';
register(bell, home);
define(); // <chunk-icon>
```

### Plain JavaScript and SVG

```js
import { bell, toSvg } from 'chunkicons';
document.querySelector('#bell').innerHTML = toSvg(bell, { size: 32 });
```

Ready-made files ship in the package:

- `chunkicons/svg/<style>/<name>.svg`: one file per icon and style, with plain hex colours, for design tools and `<img>`.
- `chunkicons/sprite/<style>.svg`: one sprite per style. Use it with `<svg><use href="/sprite/chunky.svg#cc-bell"/></svg>`.

### CLI

```sh
npx chunkicons search coin
npx chunkicons add bell home --variant outline --out ./icons
npx chunkicons svg chum-head --size 48 > chum.svg
```

## Options

Every package takes the same options (attributes on the web component are written in kebab-case, and `title` is `label`).

| Option | Default | What it does |
| --- | --- | --- |
| `size` | `24` | Width and height in px. |
| `variant` | `chunky` | `chunky`, `outline`, `duotone` or `solid`. |
| `strokeWidth` | `2` | Line weight on the 24px grid. |
| `color` | `currentColor` | Line colour. |
| `fill` / `accent` / `second` | yellow / orange / blue | The three fill colours of the chunky style. |
| `title` | none | Accessible label. Without it the icon is hidden from screen readers. |
| `animated` | `true` | `false` gives a still icon. |
| `animation` | per icon | `jiggle`, `bounce`, `pop`, `spin`, `ring`, `shake`, `beat`, `tilt`, `float`, `squish`, `nudge-up`, `nudge-down`, `nudge-left`, `nudge-right`, `flip`, `wave`. |
| `trigger` | `hover` | `hover`, `tap`, `loop` or `none`. Tapping replays the animation with any trigger except `none`. |
| `sound` | none | `true` plays the icon's own sound on tap, a name such as `"coin"` picks one, `false` keeps it quiet. |

## Sounds

Sounds are off for every icon until you turn them on:

```js
import { setSoundEnabled, setVolume } from 'chunkicons'; // also exported by each framework package
setSoundEnabled(true);
setVolume(0.3);
```

An icon with `sound` set plays when tapped even while sounds are off globally, so you can choose a few icons to be noisy.

## Theming

Colours come from CSS variables, so you can change the whole set from your stylesheet:

```css
:root {
  --cc-fill: #ffd23f;   /* main fill */
  --cc-accent: #f27b2a;
  --cc-second: #2e8fe0;
  --cc-light: #ffffff;  /* highlights and light parts */
  --cc-knock: #ffffff;  /* cut-out details in the solid style */
  --cc-dur: .72s;       /* animation length */
}
.dark { color: #fff8e8; --cc-knock: #1b1a3a; }
```

The animation styles are added to the page the first time an icon mounts. If you'd rather load them yourself, import `chunkicons/styles.css`.

## Categories

819 icons in 28 categories: arrows, interface, communication, media, files, time, devices, commerce, editor, charts, layout, shapes, math, security, maps, buildings, weather, nature, people, social, health, sports, education, home, travel, objects, food and chunk-chums (characters, the lucky block, coins, snowmen, the reindeer and friends). Browse and copy them on the docs site, or run `npx chunkicons list`.

## Develop

```sh
npm install
npm run build      # icons/ drawings -> every package
npm test           # every icon in every style, exports, CLI
npm run test:e2e   # packs each package, installs it in a fresh Vite app per framework, builds it and checks it in Chrome
npm run site       # docs site into .site/
npm run sheet      # contact sheet in .tmp/sheet.html
```

Icons are drawn in `icons/defs-*.mjs` with a short drawing syntax that `scripts/lib.mjs` explains. Each icon picks its own animation and sound.

## Tested

`npm run test:e2e` installs the packed packages into fresh apps and checks, in headless Chrome, that icons render with the right size and colours, that hover and tap animate, that reduced motion stops motion, that refs reach the `<svg>`, that unused icons are left out of the bundle, and that server rendering works:

- React 19 with Vite 6 (browser and SSR)
- Vue 3.5 with Vite 6 (browser and SSR)
- Svelte 5 with Vite 6 (browser and SSR)
- Web component and `toSvg` with Vite 6, and the one-file CDN script with no build step

## Deploying the docs site

The docs site is live at https://phcodesage.github.io/chunk-icons/. The `Docs site` workflow builds it on every push to `main` and publishes it to the `gh-pages` branch.

It's a static folder, so it can also go on Cloudflare Pages. Connect the repo there and use:

- Build command: `npm ci && npm run build && npm run site`
- Build output directory: `.site`
- Environment variable: `NODE_VERSION=22`

## Not done yet

- Native packages for SwiftUI and Flutter. The SVG files work with their SVG libraries in the meantime.
- An MCP server and a shadcn registry.
- Next.js, Nuxt, SvelteKit and Svelte 4 haven't been tested directly. Server rendering is tested through Vite.
- Angular has no package of its own. The web component should work there but hasn't been tested.

## License

MIT. Every icon was drawn from scratch for this project.
