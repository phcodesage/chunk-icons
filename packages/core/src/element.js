// <chunk-icon> custom element. Works in plain HTML and in any framework.
//
//   import { register, define } from 'chunkicons/element-core';
//   import { bell, home } from 'chunkicons';
//   register(bell, home); define();
//   <chunk-icon name="bell" variant="solid" size="32"></chunk-icon>
//
// Or import 'chunkicons/element' to register every icon at once.
import { toSvg, injectStyles, attach } from './core.js';

const registry = new Map();

/** Make icons available to <chunk-icon name="...">. */
export function register(...icons) {
  for (const icon of icons.flat()) {
    if (icon && icon.name) registry.set(icon.name, icon);
  }
  if (typeof document !== 'undefined') {
    document.querySelectorAll('chunk-icon').forEach((el) => el.render && el.render());
  }
}

const Base = typeof HTMLElement !== 'undefined' ? HTMLElement : class {};
const ATTRS = ['name', 'variant', 'size', 'stroke-width', 'color', 'fill', 'accent', 'second', 'animation', 'trigger', 'label', 'sound', 'animated'];

export class ChunkIconElement extends Base {
  static get observedAttributes() { return ATTRS; }
  connectedCallback() { this.render(); }
  disconnectedCallback() { if (this._off) this._off(); this._off = null; }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const get = (k) => this.getAttribute(k);
    const icon = registry.get(get('name'));
    if (this._off) this._off();
    this._off = null;
    if (!icon) { this.innerHTML = ''; return; }
    const animated = get('animated') !== 'false';
    this.innerHTML = toSvg(icon, {
      variant: get('variant') || undefined,
      size: get('size') || undefined,
      strokeWidth: get('stroke-width') || undefined,
      color: get('color') || undefined,
      fill: get('fill') || undefined,
      accent: get('accent') || undefined,
      second: get('second') || undefined,
      animation: get('animation') || undefined,
      trigger: get('trigger') || undefined,
      title: get('label') || undefined,
      animated,
    });
    if (!animated) return;
    injectStyles(this.ownerDocument);
    const s = get('sound');
    const sound = s === null ? undefined : s === '' || s === 'true' ? true : s === 'false' ? false : s;
    this._off = attach(this.firstElementChild, { sound, iconSound: icon.sound });
  }
}

/** Register the element under a tag name (default "chunk-icon"). */
export function define(tag = 'chunk-icon') {
  if (typeof customElements !== 'undefined' && !customElements.get(tag)) {
    customElements.define(tag, class extends ChunkIconElement {});
  }
}
