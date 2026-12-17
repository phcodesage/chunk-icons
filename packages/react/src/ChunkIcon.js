'use client';
import { createElement, forwardRef, useEffect, useRef, useImperativeHandle } from 'react';
import { buildSvg, injectStyles, attach } from 'chunkicons/core';

// React wants camelCase attribute names on SVG.
const KEEP = /^(data-|aria-|--)/;
const camelKey = (k) => (k === 'class' ? 'className' : KEEP.test(k) ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()));
function reactAttrs(a) {
  const out = {};
  for (const [k, v] of Object.entries(a)) out[camelKey(k)] = v;
  return out;
}

/**
 * Renders any Chunk Icon. Usually you import a named icon instead:
 *   import { BellIcon } from '@chunkicons/react'
 */
const ChunkIcon = forwardRef(function ChunkIcon(props, ref) {
  const {
    icon, size, variant, strokeWidth, color, fill, accent, second,
    title, animated = true, animation, trigger, sound, className, style, ...rest
  } = props;
  const el = useRef(null);
  useImperativeHandle(ref, () => el.current);
  const built = buildSvg(icon, { size, variant, strokeWidth, color, fill, accent, second, title, animated, animation, trigger, class: className });
  const iconName = icon && icon.name;
  useEffect(() => {
    if (!animated || !el.current) return undefined;
    injectStyles();
    return attach(el.current, { sound, iconSound: icon.sound });
  }, [iconName, animated, sound]);
  const kids = built.nodes.map(([tag, a], i) => createElement(tag, { key: i, ...reactAttrs(a) }));
  const attrs = reactAttrs(built.attrs);
  if (style) attrs.style = { ...(attrs.style || {}), ...style };
  return createElement('svg', { ...attrs, ...rest, ref: el },
    title ? createElement('title', null, title) : null,
    createElement('g', { className: animated ? 'cc-g' : undefined }, kids));
});

export default ChunkIcon;
export { ChunkIcon };
