// Web component + plain toSvg, the way a no-framework site would use them.
import 'chunkicons/element';
import { toSvg, heart, star } from 'chunkicons';
document.getElementById('app').innerHTML = `
  <chunk-icon id="first" name="bell" size="48"></chunk-icon>
  <chunk-icon name="home" variant="outline"></chunk-icon>
  <chunk-icon name="dice-6" variant="duotone" color="crimson"></chunk-icon>
  <chunk-icon name="chum-head" variant="solid" label="Chum"></chunk-icon>
  <chunk-icon name="search" fill="#00ff00"></chunk-icon>
  ${toSvg(star, { size: 32 })}
  <button id="btn">${toSvg(heart)} Like</button>
  <chunk-icon id="tap" name="bell" trigger="tap" sound></chunk-icon>`;
window.__refTag = 'svg';
