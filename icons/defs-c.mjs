// Icon drawings, part C: weather, people, travel, objects, food, Chunk Chums.
import { BADGE, GLYPH } from './helpers.mjs';

const RAIN_CLOUD = 'bP M7 15H17.5a3.5 3.5 0 0 0 .5-7a5.5 5.5 0 0 0-10.6-1.4A4 4 0 0 0 7 15Z';
const HEAD = 'bR 3.5 3.5 17 17 4.5';
const EYES = 'dE 9 10.5 1.2 1.7; dE 15 10.5 1.2 1.7';
const USER_GAP = 'bR 6 3 8 8 2.5; aP M11 20.5H3V17.5A4 4 0 0 1 7 13.5H14';
const pip = (x, y) => `dR ${x - 1.5} ${y - 1.5} 3 3 .8`;
const DIE = 'bR 3.5 3.5 17 17 4';

function family(prefix, base, tags) {
  const out = {};
  for (const [g, word] of [['plus', 'add invite'], ['minus', 'remove'], ['check', 'verified done'], ['x', 'delete block']]) {
    out[`${prefix}-${g}`] = [`${tags} ${word}`, `${base}; ${BADGE}; ${GLYPH[g]}`, { nh: 1 }];
  }
  return out;
}

export const weather = {
  _: { anim: 'float', sound: 'whoosh' },
  sun: ['day light bright weather', 'lL 12 2.5 12 4.5; lL 12 19.5 12 21.5; lL 2.5 12 4.5 12; lL 19.5 12 21.5 12; lL 5 5 6.4 6.4; lL 17.6 17.6 19 19; lL 19 5 17.6 6.4; lL 5 19 6.4 17.6; bR 7 7 10 10 3', { anim: 'spin', sound: 'chime' }],
  moon: ['night dark sleep', 'bP M19.5 14.5A8 8 0 1 1 9.5 4.5A6.5 6.5 0 0 0 19.5 14.5Z', { anim: 'tilt', nh: 1 }],
  'cloud-sun': ['partly cloudy weather', 'lL 9 1.8 9 3; lL 3 7.5 4.2 7.5; lL 4.8 3.3 5.6 4.1; lL 13.2 3.3 12.4 4.1; aR 5.5 4 7 7 2.2; bP M8.5 20H17.5a3.5 3.5 0 0 0 .5-7a5 5 0 0 0-9.7-1.3A4 4 0 0 0 8.5 20Z', { nh: 1 }],
  'cloud-rain': ['weather rainy storm', `${RAIN_CLOUD}; lL 8 18 7 20.5; lL 12 18 11 20.5; lL 16 18 15 20.5`],
  'cloud-snow': ['weather winter snowy', `${RAIN_CLOUD}; DR 7.1 18.1 1.8 1.8 .4; DR 11.1 19.4 1.8 1.8 .4; DR 15.1 18.1 1.8 1.8 .4`],
  'cloud-lightning': ['weather storm thunder', `${RAIN_CLOUD}; aG 12.5 12.5 9.5 17.5 12 17.5 10.8 21.5 15 15.5 12.5 15.5`, { anim: 'shake', sound: 'zap' }],
  zap: ['lightning bolt flash energy power', 'aG 13.5 2.5 5 13.5 11 13.5 9.5 21.5 19 9.5 13 9.5', { anim: 'shake', sound: 'zap' }],
  snowflake: ['winter cold frozen', 'lL 12 3 12 21; lL 4.2 7.5 19.8 16.5; lL 4.2 16.5 19.8 7.5; lL 9.5 4.5 12 7 14.5 4.5; lL 9.5 19.5 12 17 14.5 19.5; wR 10 10 4 4 1', { anim: 'spin' }],
  wind: ['air breeze weather', 'lP M3 8H13a2.5 2.5 0 1 0-2.5-2.5; lP M3 12H18a2.5 2.5 0 1 1-2.5 2.5; lP M3 16H9a2.5 2.5 0 1 1-2.5 2.5', { anim: 'nudge-right' }],
  umbrella: ['rain protection weather', 'lP M12 12V18.5a2 2 0 0 1-4 0; bP M3 12A9 9 0 0 1 21 12Z', { anim: 'tilt', nh: 1 }],
  thermometer: ['temperature heat weather', 'bR 9.5 3 5 12 2.5; aC 12 17 3.5; kL 12 7 12 12', { anim: 'jiggle', nh: 1 }],
  droplet: ['water liquid drop', 'sP M12 3C12 3 5.5 10 5.5 14.5A6.5 6.5 0 0 0 18.5 14.5C18.5 10 12 3 12 3Z; hP M8.6 14.2a3.4 3.4 0 0 0 1.6 3', { anim: 'squish', sound: 'pop' }],
  flame: ['fire hot burn trending', 'aP M12 21C8 21 5.5 18.3 5.5 15C5.5 11 9 9 9 5C11.5 6.5 12.5 8.5 12.5 10.5C13.5 9.5 14 8.5 14 7C16.8 9 18.5 12 18.5 15C18.5 18.3 16 21 12 21Z; bP M12 21C10.3 21 9.2 19.8 9.2 18.3C9.2 16.5 11 15.5 11.5 13.5C13.5 14.8 14.8 16.5 14.8 18.3C14.8 19.8 13.7 21 12 21Z', { anim: 'squish', nh: 1 }],
  leaf: ['nature plant eco green', 'bP M5 19C5 10 10 5 20 4C19.5 13 15 19 6 19Z; kL 5 19 13.5 10.5', { anim: 'wave', nh: 1 }],
  tree: ['nature forest plant', 'aR 10.5 15 3 6 .8; bR 5 3.5 14 12 3.5', { anim: 'wave' }],
  flower: ['nature plant bloom', 'lL 12 15 12 21; bR 9.5 3 5 6 2; bR 3 9.5 6 5 2; bR 15 9.5 6 5 2; aR 9 9 6 6 1.8', { anim: 'wave', nh: 1 }],
  mountain: ['nature hill landscape', 'bP M2.5 20L9.5 7L14 15L16 11.5L21.5 20Z; wP M7.6 10.5L9.5 7L11.4 10.5L10.5 11.6L9.5 10.6L8.5 11.6Z', { anim: 'bounce', nh: 1 }],
  waves: ['water sea ocean', 'lP M2.5 9C5 6.5 7 6.5 9.5 9S14 11.5 16.5 9S19.5 6.5 21.5 9; lP M2.5 15C5 12.5 7 12.5 9.5 15S14 17.5 16.5 15S19.5 12.5 21.5 15', { anim: 'nudge-right' }],
  sparkles: ['magic stars ai shine new', 'bP M10 6.5C10.5 10.8 12.7 13 17 13.5C12.7 14 10.5 16.2 10 20.5C9.5 16.2 7.3 14 3 13.5C7.3 13 9.5 10.8 10 6.5Z; aP M18 3C18.3 4.9 19.1 5.7 21 6C19.1 6.3 18.3 7.1 18 9C17.7 7.1 16.9 6.3 15 6C16.9 5.7 17.7 4.9 18 3Z', { anim: 'pop', sound: 'chime', nh: 1 }],
  rainbow: ['weather colors pride', 'lP M2.5 18a9.5 9.5 0 0 1 19 0; lP M6 18a6 6 0 0 1 12 0; lP M9.5 18a2.5 2.5 0 0 1 5 0', { anim: 'pop' }],
  planet: ['space saturn orbit', 'aE 12 12 10 3.2 @rotate(-20 12 12); bC 12 12 6', { anim: 'spin' }],
};

export const people = {
  _: { anim: 'bounce', sound: 'boing' },
  user: ['person account profile avatar', 'bR 8 3 8 8 2.5; aP M4.5 20.5V17.5A4 4 0 0 1 8.5 13.5H15.5A4 4 0 0 1 19.5 17.5V20.5Z'],
  users: ['people team group friends', 'bR 5 4 7 7 2.2; aP M2.5 20V17.5A3.5 3.5 0 0 1 6 14H11A3.5 3.5 0 0 1 14.5 17.5V20Z; bR 14 5.5 6 6 2; sP M15.5 14H18A3.5 3.5 0 0 1 21.5 17.5V20H15.5Z'],
  ...family('user', USER_GAP, 'person account'),
  'face-happy': ['smile emoji chum', `${HEAD}; ${EYES}; kP M8.5 14C10 16.3 14 16.3 15.5 14`],
  'face-laugh': ['grin joy emoji chum', `${HEAD}; ${EYES}; dP M8 13.5H16C16 16 14.3 17.5 12 17.5C9.7 17.5 8 16 8 13.5Z; wR 9.8 13.5 4.4 1.2 .3`, { anim: 'squish' }],
  'face-sad': ['unhappy frown emoji chum', `${HEAD}; ${EYES}; kP M8.5 16.5C10 14.5 14 14.5 15.5 16.5`, { anim: 'tilt' }],
  'face-meh': ['neutral emoji chum', `${HEAD}; ${EYES}; kL 9 15.5 15 15.5`, { anim: 'tilt' }],
  'face-wink': ['emoji chum playful', `${HEAD}; dE 9 10.5 1.2 1.7; kL 13.5 10.5 16.5 10.5; kP M8.5 14C10 16.3 14 16.3 15.5 14`, { anim: 'wave' }],
  'face-surprised': ['shock wow emoji chum', `${HEAD}; ${EYES}; dE 12 15.5 1.8 2.2`, { anim: 'pop' }],
  'face-cool': ['sunglasses emoji chum', `${HEAD}; dR 6 8.5 5 3.5 1; dR 13 8.5 5 3.5 1; kL 11 9.5 13 9.5; kP M9 14.5C10.5 16 13.5 16 15 14.5`, { anim: 'tilt' }],
  'face-angry': ['mad emoji chum', `${HEAD}; ${EYES}; kL 7 7.5 10.5 8.5; kL 17 7.5 13.5 8.5; kP M8.5 16.5C10 14.5 14 14.5 15.5 16.5`, { anim: 'shake', sound: 'thud' }],
  'face-sleepy': ['tired sleep emoji chum', `${HEAD}; kL 7.5 11 10.5 11; kL 13.5 11 16.5 11; kL 10.5 15.5 13.5 15.5`, { anim: 'float' }],
  'face-hush': ['quiet shh secret emoji chum', `${HEAD}; ${EYES}; aR 10.8 12.5 2.4 6.5 1.2; kR 10.8 12.5 2.4 6.5 1.2`, { anim: 'jiggle' }],
  crown: ['king queen winner premium', 'bP M3.5 8L7.5 12L12 5L16.5 12L20.5 8L19 18H5Z; kL 5.6 15 18.4 15', { sound: 'coin', nh: 1 }],
  ghost: ['spooky halloween boo', 'wP M5.5 20.5V10.5a6.5 6.5 0 0 1 13 0V20.5L16.3 18.5L14.2 20.5L12 18.5L9.8 20.5L7.7 18.5Z; dR 8.8 9.5 2 3 1; dR 13.2 9.5 2 3 1', { anim: 'float' }],
};

export const travel = {
  _: { anim: 'nudge-right', sound: 'whoosh' },
  map: ['location route travel', 'bP M3 6L9 3.5L15 6L21 3.5V18L15 20.5L9 18L3 20.5Z; kL 9 3.5 9 18; kL 15 6 15 20.5', { anim: 'flip', nh: 1 }],
  'map-pin': ['location place marker', 'bP M12 21C12 21 5 14.5 5 9.5a7 7 0 0 1 14 0C19 14.5 12 21 12 21Z; wC 12 9.5 2.6', { anim: 'bounce', sound: 'pop', nh: 1 }],
  navigation: ['direction gps arrow', 'bG 12 2.5 19.5 20.5 12 16.5 4.5 20.5', { anim: 'nudge-up', nh: 1 }],
  compass: ['direction explore north', 'bC 12 12 8.5; aG 15 9 13.2 13.2 9 15 10.8 10.8; kG 15 9 13.2 13.2 9 15 10.8 10.8', { anim: 'spin' }],
  car: ['vehicle drive auto', 'bP M3 13L5 7.5A2 2 0 0 1 6.9 6H17.1A2 2 0 0 1 19 7.5L21 13V17A1 1 0 0 1 20 18H4A1 1 0 0 1 3 17Z; wP M6.5 11.5L7.6 8.5H16.4L17.5 11.5Z; aR 5.5 16 4 4.5 1.2; aR 14.5 16 4 4.5 1.2', { nh: 1 }],
  bus: ['transport vehicle public', 'bR 4 3 16 15 2.5; wR 6.5 5.5 11 5.5 1; aR 6 17 3.5 3.5 .8; aR 14.5 17 3.5 3.5 .8; dC 7.5 14 1; dC 16.5 14 1', { nh: 1 }],
  train: ['transport rail subway', 'lL 7 21 9 18; lL 17 21 15 18; bR 5 3 14 15 3; wR 7.5 6 9 5 1; dC 8.5 14.5 1; dC 15.5 14.5 1', { nh: 1 }],
  bike: ['bicycle cycle ride', 'lC 6 16 3.5; lC 18 16 3.5; lP M6 16L9.5 9H15.5L18 16; lL 9.5 9 12.5 16; lL 8 6.5 11 6.5; lL 15.5 9 14.8 6.5 17 6.5'],
  plane: ['flight airplane travel', 'aR 3 11 18 4 1.5; aR 8 18 8 3 1; bR 10 2.5 4 19 2', { anim: 'float', nh: 1 }],
  rocket: ['launch space startup', 'aP M10 14H14L13 18.5L12 21L11 18.5Z; aP M8 11.5L5 14.5V18L8 16Z; aP M16 11.5L19 14.5V18L16 16Z; bP M12 2.5C15.5 5 16.5 9 16 14H8C7.5 9 8.5 5 12 2.5Z; sC 12 9 1.8', { anim: 'nudge-up', nh: 1 }],
  boat: ['ship sail sea', 'wG 11.5 3.5 11.5 12 18.5 12; aG 10 6 10 12 5.5 12; bP M3 14H21L18.5 19.5H5.5Z', { anim: 'tilt', nh: 1 }],
  anchor: ['marine port ship', 'lC 12 5.5 2.2; lL 12 7.7 12 20.5; lL 8.5 10.5 15.5 10.5; lP M4.5 13.5A7.5 7.5 0 0 0 19.5 13.5', { anim: 'jiggle' }],
  building: ['office city company', 'bR 5 3 14 18 1.5; dR 8 6 2 2 .4; dR 14 6 2 2 .4; dR 8 10 2 2 .4; dR 14 10 2 2 .4; kP M10 21V16.5H14V21', { nh: 1 }],
  tent: ['camp outdoor', 'bP M12 3.5L21 20H3Z; aG 12 11 15.5 20 8.5 20', { anim: 'bounce', nh: 1 }],
  earth: ['world travel international planet', 'bC 12 12 8.5; kP M5 8.5C8 9.5 9 7 12 8.5S14.5 13 17 12.5S20 15 20 15; kP M8 17.5C9 15.5 11.5 15.5 12 18', { anim: 'spin' }],
};

export const objects = {
  _: { anim: 'jiggle', sound: 'pop' },
  hammer: ['build tool fix', 'aR 9.5 9 4 12 1.5 @rotate(-30 12 12); bR 4 3.5 12 5.5 1.5 @rotate(-30 12 12)', { anim: 'tilt', sound: 'thud', nh: 1 }],
  wrench: ['tool fix settings repair', 'bP M15 3.5A5 5 0 0 0 10.4 10.3L3.8 16.9A2.2 2.2 0 0 0 7.1 20.2L13.7 13.6A5 5 0 0 0 20.5 9L17.6 11.9L14.6 11.4L12.1 8.9L12.6 5.9Z', { anim: 'tilt', sound: 'click', nh: 1 }],
  scissors: ['cut clip', 'lL 8.2 8.2 20 18; lL 8.2 15.8 20 6; bC 6 6.5 2.7; bC 6 17.5 2.7', { anim: 'squish', sound: 'click', nh: 1 }],
  brush: ['paint art design', 'aP M8.6 14.2L18.3 4.5a1.5 1.5 0 0 1 2.1 2.1L10.8 16.4Z; bP M4 20C4 17 5 15 7.5 15C9.3 15 10 16.4 9.5 17.8C9 19.4 6.8 20.3 4 20Z', { anim: 'wave', nh: 1 }],
  palette: ['colors paint art theme design', 'bP M12 3A9 9 0 0 0 12 21C13.4 21 14 20.3 14 19.3C14 18.3 13.3 17.8 13.3 16.8C13.3 15.8 14.1 15 15.2 15H17A4 4 0 0 0 21 11C21 6.6 17 3 12 3Z; sC 7.5 11.5 1.6; aC 10.5 7 1.6; wC 15.5 8 1.6', { anim: 'tilt', nh: 1 }],
  magnet: ['attract pull', 'aP M5 3.5H9.5V12a2.5 2.5 0 0 0 5 0V3.5H19V12a7 7 0 0 1-14 0Z; wR 5 3.5 4.5 3.5 .5; wR 14.5 3.5 4.5 3.5 .5', { anim: 'shake', sound: 'zap', nh: 1 }],
  lightbulb: ['idea tip light', 'bP M9 16.5C9 14.5 6 13 6 9.5A6 6 0 0 1 18 9.5C18 13 15 14.5 15 16.5Z; aR 9 16.5 6 4.5 1.5; kL 9 18.75 15 18.75', { anim: 'pop', sound: 'chime' }],
  trophy: ['winner award prize cup', 'lP M7 5.5H4.5V7.5A3 3 0 0 0 7.5 10.5; lP M17 5.5H19.5V7.5A3 3 0 0 1 16.5 10.5; lL 12 14 12 17; bP M7 3.5H17V9A5 5 0 0 1 7 9Z; aR 7.5 17 9 3.5 1', { anim: 'bounce', sound: 'chime' }],
  medal: ['award badge prize', 'aG 7.5 3 16.5 3 14.5 9.5 9.5 9.5; bR 6.5 9.5 11 11 3.5; kL 12 12.5 12 17.5', { anim: 'flip', sound: 'chime' }],
  target: ['goal aim focus', 'bC 12 12 8.5; wC 12 12 5.5; aC 12 12 2.5', { anim: 'pop' }],
  puzzle: ['piece plugin extension game', 'bP M4 6H9a2 2 0 1 1 4 0H18V11a2 2 0 1 1 0 4V20H13a2 2 0 1 0-4 0H4V15a2 2 0 1 1 0-4Z', { anim: 'tilt', nh: 1 }],
  'dice-1': ['die game random', `${DIE}; ${pip(12, 12)}`, { anim: 'spin', sound: 'thud' }],
  'dice-2': ['die game random', `${DIE}; ${pip(8.5, 8.5)}; ${pip(15.5, 15.5)}`, { anim: 'spin', sound: 'thud' }],
  'dice-3': ['die game random', `${DIE}; ${pip(8.5, 8.5)}; ${pip(12, 12)}; ${pip(15.5, 15.5)}`, { anim: 'spin', sound: 'thud' }],
  'dice-4': ['die game random', `${DIE}; ${pip(8.5, 8.5)}; ${pip(15.5, 8.5)}; ${pip(8.5, 15.5)}; ${pip(15.5, 15.5)}`, { anim: 'spin', sound: 'thud' }],
  'dice-5': ['die game random', `${DIE}; ${pip(8.5, 8.5)}; ${pip(15.5, 8.5)}; ${pip(12, 12)}; ${pip(8.5, 15.5)}; ${pip(15.5, 15.5)}`, { anim: 'spin', sound: 'thud' }],
  'dice-6': ['die game random', `${DIE}; ${pip(8.5, 7.8)}; ${pip(15.5, 7.8)}; ${pip(8.5, 12)}; ${pip(15.5, 12)}; ${pip(8.5, 16.2)}; ${pip(15.5, 16.2)}`, { anim: 'spin', sound: 'thud' }],
  bomb: ['explode boom game', 'lP M15 9.5L17.5 7; aG 19.5 2.8 20.3 4.8 21.7 5.5 20.3 6.2 19.5 8.2 18.7 6.2 17.3 5.5 18.7 4.8; bC 11 14 7', { anim: 'shake', sound: 'zap' }],
  sword: ['weapon game battle attack', 'lL 5 12 12 19; lL 6.5 17.5 4 20; wG 20.5 3.5 20 7.5 10.5 17 7 13.5 16.5 4', { anim: 'wave', sound: 'zap', nh: 1 }],
  potion: ['magic flask lab game', 'bP M10 3.5H14V8.5C17 9.5 19 12 19 15A7 7 0 0 1 5 15C5 12 7 9.5 10 8.5Z; sP M5.6 14H18.4C18.4 18 15.6 20.6 12 20.6C8.4 20.6 5.6 18 5.6 14Z; aR 9.5 2.5 5 2.5 .8', { anim: 'jiggle', sound: 'boing', nh: 1 }],
  cube: ['block box 3d voxel', 'aG 12 3 20 7.5 12 12 4 7.5; bG 4 7.5 12 12 12 21 4 16.5; sG 12 12 20 7.5 20 16.5 12 21', { anim: 'bounce', sound: 'thud', nh: 1 }],
  chest: ['treasure loot box reward', 'bR 4 10 16 10 1.5; aP M4 10V8A4 4 0 0 1 8 4H16A4 4 0 0 1 20 8V10Z; wR 10.5 8.5 3 4 .8', { anim: 'bounce', sound: 'coin', nh: 1 }],
  'heart-pixel': ['life health game love', 'bP M7 5.5H10V7.5H14V5.5H17V7.5H19V12.5H17V14.5H15V16.5H13V18.5H11V16.5H9V14.5H7V12.5H5V7.5H7Z', { anim: 'beat', sound: 'coin', nh: 1 }],
  'lucky-block': ['question mystery box chunk chums', 'bR 3.5 3.5 17 17 3.5; kP M9.5 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.7v.4; dR 11 16 2 2 .5; dC 6.6 6.6 .9; dC 17.4 6.6 .9; dC 6.6 17.4 .9; dC 17.4 17.4 .9', { anim: 'bounce', sound: 'coin', nh: 1 }],
  brick: ['block build toy chunk chums', 'aR 6 4 4 2.5 .8; aR 14 4 4 2.5 .8; bR 3 6.5 18 13 2', { anim: 'bounce', sound: 'thud' }],
};

export const food = {
  _: { anim: 'squish', sound: 'pop' },
  pizza: ['food slice snack', 'bP M12 21L3.5 6.5C8.5 3.5 15.5 3.5 20.5 6.5Z; aP M3.5 6.5C8.5 3.5 15.5 3.5 20.5 6.5L19.3 8.6C14.8 6 9.2 6 4.7 8.6Z; aC 10.5 11 1.4; aC 14 10.5 1.2; aC 12.2 15 1.2', { nh: 1 }],
  burger: ['food fast meal', 'bP M4 11A8 6.5 0 0 1 20 11Z; aR 3.5 12.5 17 3 1.5; bR 4 16.5 16 4 1.5', { nh: 1 }],
  coffee: ['drink cafe cup mug', 'lP M9 3.5C8 4.5 10 5.5 9 6.5; lP M13 3.5C12 4.5 14 5.5 13 6.5; lP M17 11H18.5A2.5 2.5 0 0 1 18.5 16H17; bP M5 9H17V15.5A4.5 4.5 0 0 1 12.5 20H9.5A4.5 4.5 0 0 1 5 15.5Z', { anim: 'tilt', nh: 1 }],
  'ice-cream': ['dessert sweet cone', 'aG 7.5 12 16.5 12 12 21; bR 6.5 3.5 11 9 4'],
  cookie: ['snack sweet biscuit', 'bC 12 12 8.5; dR 8 8 2 2 .4; dR 13.5 9.5 2 2 .4; dR 9.5 14 2 2 .4; dR 14.5 14.5 1.8 1.8 .4', { anim: 'spin', nh: 1 }],
  cake: ['birthday dessert party', 'aP M12 2.5C13.2 3.8 13.2 5 12 5.2C10.8 5 10.8 3.8 12 2.5Z; sR 11 7 2 5 .5; bR 4 12 16 8.5 1.5; kP M4 15C6 17 8 13 10 15S14 17 16 15S19 13 20 15', { anim: 'bounce', sound: 'chime', nh: 1 }],
  apple: ['fruit food healthy', 'lL 12 7 12.5 3.5; aP M12 7C9.5 5.5 4.5 6 4.5 11.5C4.5 16 7.5 20.5 10 20.5C11 20.5 11.3 20 12 20C12.7 20 13 20.5 14 20.5C16.5 20.5 19.5 16 19.5 11.5C19.5 6 14.5 5.5 12 7Z; bP M13 5C13.5 3 15.5 2.5 17 3C16.5 5 15 5.5 13 5Z', { nh: 1 }],
  egg: ['food breakfast', 'wP M12 3C15.5 3 18.5 9 18.5 14A6.5 6.5 0 0 1 5.5 14C5.5 9 8.5 3 12 3Z; hP M8.6 13a3.6 4.6 0 0 1 1.4-4', { anim: 'jiggle' }],
  fries: ['food fast snack', 'bR 7 4 2.5 7 .8; bR 10.75 3 2.5 8 .8; bR 14.5 4.5 2.5 6.5 .8; aP M5.5 10H18.5L17 20.5H7Z', { nh: 1 }],
  donut: ['snack sweet doughnut', 'bC 12 12 8.5; aP M5.5 11.5A6.5 6.5 0 0 1 18.5 11.5C18.5 13 17 13 16 14S13.5 15 12 14S9 13.5 8 14.5S5.5 13 5.5 11.5Z; wC 12 11.5 2.6', { anim: 'spin', nh: 1 }],
};

export const chums = {
  _: { anim: 'bounce', sound: 'boing' },
  'chum-head': ['chunk chums mascot avatar character', 'bR 5 8.5 14 12 4; aR 4.5 5 15 5 2.5; wC 12 4.2 1.3; dE 9.5 13.5 1 1.5; dE 14.5 13.5 1 1.5; dP M9 16H15C15 18 13.7 19 12 19C10.3 19 9 18 9 16Z', { nh: 1 }],
  chum: ['chunk chums mascot character wave hello', 'bR 4.6 8.5 3 6.5 1; sR 8 15.5 3.9 6 .8; sR 12.1 15.5 3.9 6 .8; aR 8 8.5 8 7 1; bR 9 2.5 6 5.5 1.8; bR 16 3.2 3 6.5 1 @rotate(28 17.5 9.7); dC 10.8 5.1 .7; dC 13.2 5.1 .7', { anim: 'wave', nh: 1 }],
  'chum-beanie': ['hat winter chunk chums', 'wC 12 5 1.6; bP M5 13A7 6.5 0 0 1 19 13Z; aR 4 12 16 5.5 2.5', { anim: 'jiggle', nh: 1 }],
  snowball: ['winter snow throw chunk chums', 'wC 12 12.5 7.5', { anim: 'bounce', sound: 'thud' }],
  snowman: ['winter christmas snow chunk chums', 'wR 6.5 11 11 9.5 3; wR 8 3.5 8 7.5 2.5; dC 10.5 6.5 .8; dC 13.5 6.5 .8; aG 12 7.7 15.5 8.4 12 9.1; dC 12 14 .8; dC 12 17 .8', { anim: 'wave', nh: 1 }],
  sled: ['winter snow ride chunk chums', 'lP M3 17.5H18a3 3 0 0 0 3-3; lL 7 14 7 17.5; lL 15 14 15 17.5; bR 5 10 13 4 1.2', { anim: 'nudge-right', sound: 'whoosh' }],
  reindeer: ['moss christmas deer chunk chums', 'lP M8.5 7L6.5 3.5M7.3 5L4.5 4.3; lP M15.5 7L17.5 3.5M16.7 5L19.5 4.3; bR 6.5 7 11 12 3.5; dE 9.8 11.2 .9 1.3; dE 14.2 11.2 .9 1.3; aC 12 15.4 1.9', { anim: 'jiggle', nh: 1 }],
  robot: ['bolt bot ai machine chunk chums', 'lL 12 3.5 12 6; aR 10.8 2 2.4 2.4 .5; aR 3 10 2 4 .5; aR 19 10 2 4 .5; sR 5 6 14 12 2.5; wR 7.5 9 3.5 3.5 .8; wR 13 9 3.5 3.5 .8; dR 8.35 9.85 1.8 1.8 .4; dR 13.85 9.85 1.8 1.8 .4; kL 9 15 15 15', { anim: 'jiggle', sound: 'zap', nh: 1 }],
  'party-popper': ['celebrate confetti party tada', 'bG 3.5 20.5 8 8.5 15.5 16; aR 13 3 2.2 2.2 .5 @rotate(20 14 4); aR 18 8 2.2 2.2 .5 @rotate(-20 19 9); sR 16.5 13 2.2 2.2 .5; lP M11 9C11.5 7 13 6.5 13 4.5; lP M15 13C17 12.5 18 13.5 20 13', { anim: 'pop', sound: 'chime', nh: 1 }],
};
