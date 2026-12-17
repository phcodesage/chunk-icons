// One-file builds for a <script> tag or CDN, no bundler needed:
//   <script src="https://unpkg.com/chunkicons/dist/chunkicons.element.min.js"></script>
//   <chunk-icon name="bell"></chunk-icon>
import { build } from 'esbuild';
const dist = new URL('../packages/core/dist/', import.meta.url).pathname;
await build({ entryPoints: [dist + 'element.js'], outfile: dist + 'chunkicons.element.min.js', bundle: true, minify: true, format: 'iife', globalName: 'ChunkIcons', target: 'es2018', legalComments: 'none', banner: { js: '/*! Chunk Icons | MIT | github.com/phcodesage/chunk-icons */' } });
await build({ entryPoints: [dist + 'index.js'], outfile: dist + 'chunkicons.esm.min.js', bundle: true, minify: true, format: 'esm', target: 'es2018', legalComments: 'none' });
console.log('bundled');
