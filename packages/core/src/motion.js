// Spring animations and optional sounds. The CSS is injected once at runtime
// (or import 'chunkicons/styles.css' yourself). Everything respects
// prefers-reduced-motion, and sounds stay off unless you turn them on.

export const ANIMATIONS = ['jiggle', 'bounce', 'pop', 'spin', 'ring', 'shake', 'beat', 'tilt', 'float', 'squish', 'nudge-up', 'nudge-down', 'nudge-left', 'nudge-right', 'flip', 'wave'];

const K = (name, frames) => `@keyframes cc-${name}{${frames}}`;
// Damped-spring keyframes: each overshoots and settles.
const KEYFRAMES = [
  K('jiggle', '0%{transform:rotate(0)}15%{transform:rotate(-14deg)}30%{transform:rotate(11deg)}45%{transform:rotate(-7deg)}60%{transform:rotate(4deg)}78%{transform:rotate(-1.5deg)}100%{transform:rotate(0)}'),
  K('bounce', '0%{transform:translateY(0) scale(1,1)}18%{transform:translateY(0) scale(1.14,.86)}38%{transform:translateY(-24%) scale(.92,1.08)}58%{transform:translateY(0) scale(1.1,.9)}74%{transform:translateY(-6%) scale(.98,1.02)}88%{transform:translateY(0) scale(1.02,.98)}100%{transform:none}'),
  K('pop', '0%{transform:scale(1)}28%{transform:scale(1.28)}48%{transform:scale(.88)}66%{transform:scale(1.08)}82%{transform:scale(.97)}100%{transform:scale(1)}'),
  K('spin', '0%{transform:rotate(0)}65%{transform:rotate(390deg)}82%{transform:rotate(350deg)}100%{transform:rotate(360deg)}'),
  K('ring', '0%{transform:rotate(0)}12%{transform:rotate(18deg)}26%{transform:rotate(-16deg)}40%{transform:rotate(12deg)}54%{transform:rotate(-8deg)}68%{transform:rotate(5deg)}84%{transform:rotate(-2deg)}100%{transform:rotate(0)}'),
  K('shake', '0%{transform:translateX(0)}14%{transform:translateX(-12%)}28%{transform:translateX(10%)}42%{transform:translateX(-8%)}56%{transform:translateX(5%)}72%{transform:translateX(-2%)}100%{transform:translateX(0)}'),
  K('beat', '0%{transform:scale(1)}16%{transform:scale(1.26)}32%{transform:scale(.96)}48%{transform:scale(1.16)}68%{transform:scale(.99)}100%{transform:scale(1)}'),
  K('tilt', '0%{transform:rotate(0) translateY(0)}25%{transform:rotate(-12deg) translateY(-8%)}50%{transform:rotate(6deg) translateY(0)}70%{transform:rotate(-3deg)}100%{transform:rotate(0)}'),
  K('float', '0%{transform:translateY(0) rotate(0)}30%{transform:translateY(-18%) rotate(-4deg)}55%{transform:translateY(4%) rotate(2deg)}75%{transform:translateY(-4%) rotate(-1deg)}100%{transform:translateY(0) rotate(0)}'),
  K('squish', '0%{transform:scale(1,1)}20%{transform:scale(1.25,.75)}40%{transform:scale(.85,1.18)}60%{transform:scale(1.08,.94)}80%{transform:scale(.98,1.02)}100%{transform:scale(1,1)}'),
  K('nudge-up', '0%{transform:translateY(0)}30%{transform:translateY(-24%)}52%{transform:translateY(8%)}72%{transform:translateY(-4%)}100%{transform:translateY(0)}'),
  K('nudge-down', '0%{transform:translateY(0)}30%{transform:translateY(24%)}52%{transform:translateY(-8%)}72%{transform:translateY(4%)}100%{transform:translateY(0)}'),
  K('nudge-left', '0%{transform:translateX(0)}30%{transform:translateX(-24%)}52%{transform:translateX(8%)}72%{transform:translateX(-4%)}100%{transform:translateX(0)}'),
  K('nudge-right', '0%{transform:translateX(0)}30%{transform:translateX(24%)}52%{transform:translateX(-8%)}72%{transform:translateX(4%)}100%{transform:translateX(0)}'),
  K('flip', '0%{transform:scaleX(1)}35%{transform:scaleX(-1)}60%{transform:scaleX(-1.08)}80%{transform:scaleX(1.06)}100%{transform:scaleX(1)}'),
  K('wave', '0%{transform:rotate(0)}15%{transform:rotate(16deg)}30%{transform:rotate(-8deg)}45%{transform:rotate(14deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(4deg)}100%{transform:rotate(0)}'),
].join('');

const PLAY = 'animation:var(--cc-k) var(--cc-dur,.72s) cubic-bezier(.33,.9,.45,1) both';
export const CSS =
  'chunk-icon{display:inline-flex;line-height:0;vertical-align:middle}.cc-icon{overflow:visible;flex-shrink:0;vertical-align:middle}' +
  '.cc-icon .cc-g{transform-box:view-box;transform-origin:50% 50%}' +
  '.cc-icon[data-anim=ring] .cc-g{transform-origin:50% 12%}' +
  '.cc-icon[data-anim=wave] .cc-g{transform-origin:70% 85%}' +
  ANIMATIONS.map((a) => `.cc-icon[data-anim=${a}]{--cc-k:cc-${a}}`).join('') +
  `.cc-icon[data-trigger=hover]:hover .cc-g,:is(button,a,label,summary,[role=button],[role=menuitem],[role=tab],.cc-trigger):is(:hover,:focus-visible) .cc-icon[data-trigger=hover] .cc-g,.cc-icon.cc-play .cc-g{${PLAY}}` +
  '.cc-icon[data-trigger=loop] .cc-g{animation:var(--cc-k) var(--cc-dur,1.4s) cubic-bezier(.33,.9,.45,1) infinite}' +
  '@media (prefers-reduced-motion:reduce){.cc-icon .cc-g{animation:none!important}}' +
  KEYFRAMES;

let injected = false;
/** Add the animation stylesheet to the page once. Safe to call during SSR. */
export function injectStyles(doc = typeof document !== 'undefined' ? document : null) {
  if (injected || !doc) return;
  injected = true;
  if (doc.getElementById('chunkicons-css')) return;
  const el = doc.createElement('style');
  el.id = 'chunkicons-css';
  el.textContent = CSS;
  (doc.head || doc.documentElement).appendChild(el);
}

// ---------------------------------------------------------------- sounds
// Every sound is synthesised with Web Audio: no audio files, nothing to license.
export const SOUNDS = ['pop', 'boing', 'blip', 'coin', 'click', 'whoosh', 'thud', 'chime', 'zap'];

let soundsOn = false;
let volume = 0.35;
let ctx = null;

/** Turn sounds on or off for every icon (off by default). */
export function setSoundEnabled(on) { soundsOn = !!on; }
export function isSoundEnabled() { return soundsOn; }
/** Master volume from 0 to 1. */
export function setVolume(v) { volume = Math.max(0, Math.min(1, +v || 0)); }

function audio() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(c, { type = 'sine', from, to, dur, gain = 1, at = 0 }) {
  const t = c.currentTime + at;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volume * gain, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise(c, { dur, from = 800, to = 3000, gain = 0.6 }) {
  const t = c.currentTime;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(volume * gain, t);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
}

const RECIPES = {
  pop: (c) => tone(c, { from: 620, to: 180, dur: 0.12 }),
  boing: (c) => { tone(c, { from: 160, to: 520, dur: 0.22, gain: 0.8 }); tone(c, { type: 'triangle', from: 320, to: 900, dur: 0.18, gain: 0.3 }); },
  blip: (c) => tone(c, { type: 'square', from: 880, dur: 0.06, gain: 0.25 }),
  coin: (c) => { tone(c, { type: 'square', from: 988, dur: 0.08, gain: 0.22 }); tone(c, { type: 'square', from: 1319, dur: 0.22, gain: 0.22, at: 0.08 }); },
  click: (c) => noise(c, { dur: 0.03, from: 2000, to: 4000, gain: 0.5 }),
  whoosh: (c) => noise(c, { dur: 0.28, from: 300, to: 2400, gain: 0.5 }),
  thud: (c) => tone(c, { from: 140, to: 50, dur: 0.18, gain: 1 }),
  chime: (c) => { tone(c, { type: 'triangle', from: 1047, dur: 0.4, gain: 0.5 }); tone(c, { type: 'sine', from: 1568, dur: 0.5, gain: 0.25, at: 0.05 }); },
  zap: (c) => tone(c, { type: 'sawtooth', from: 1400, to: 120, dur: 0.16, gain: 0.18 }),
};

/** Play one of the built-in sounds. `force` plays it even when sounds are off. */
export function playSound(name, { force = false } = {}) {
  if ((!soundsOn && !force) || !RECIPES[name]) return;
  const c = audio();
  if (c) RECIPES[name](c);
}

// ---------------------------------------------------------------- behaviour
/**
 * Wire an icon element up for tap-to-replay and optional sound.
 * Returns a cleanup function. Hover needs no JavaScript at all.
 * @param {SVGElement} svg
 * @param {{sound?: boolean|string, iconSound?: string}} [opts]
 */
export function attach(svg, opts = {}) {
  if (!svg || typeof window === 'undefined') return () => {};
  injectStyles(svg.ownerDocument);
  const host = svg.closest('button,a,label,summary,[role=button],[role=menuitem],[role=tab],.cc-trigger') || svg;
  const onDown = () => {
    if (svg.getAttribute('data-trigger') === 'none') return;
    replay(svg);
    const s = opts.sound;
    if (s) playSound(typeof s === 'string' ? s : opts.iconSound || 'pop', { force: true });
    else if (s === undefined && opts.iconSound) playSound(opts.iconSound);
  };
  host.addEventListener('pointerdown', onDown);
  const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') onDown(); };
  if (host !== svg) host.addEventListener('keydown', onKey);
  return () => { host.removeEventListener('pointerdown', onDown); host.removeEventListener('keydown', onKey); };
}

/** Play an icon's animation once, now. */
export function replay(svg) {
  svg.classList.remove('cc-play');
  // Force a reflow so the animation restarts.
  void svg.getBoundingClientRect();
  svg.classList.add('cc-play');
  const g = svg.querySelector('.cc-g');
  const done = () => { svg.classList.remove('cc-play'); g && g.removeEventListener('animationend', done); };
  if (g) g.addEventListener('animationend', done);
}
