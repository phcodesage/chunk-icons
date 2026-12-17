// Icon drawings, part F: nature, health, sports, education, home, social,
// plus more weather, people, travel, objects, food and Chunk Chums icons.
import { star, ngon } from './helpers.mjs';

const HEART = 'bP M12 20C5 15.5 3 12.5 3 9.2A4.6 4.6 0 0 1 12 7.2A4.6 4.6 0 0 1 21 9.2C21 12.5 19 15.5 12 20Z';
const HEAD = 'bR 3.5 3.5 17 17 4.5';
const EYES = 'dE 9 10.5 1.2 1.7; dE 15 10.5 1.2 1.7';
const SMILE = 'kL 11 16.5 12 17.3 13 16.5';
const RAIN_CLOUD = 'bP M7 15H17.5a3.5 3.5 0 0 0 .5-7a5.5 5.5 0 0 0-10.6-1.4A4 4 0 0 0 7 15Z';
const USER_GAP = 'bR 6 3 8 8 2.5; aP M11 20.5H3V17.5A4 4 0 0 1 7 13.5H14';
const pol = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return `${+(cx + r * Math.cos(a)).toFixed(2)} ${+(cy + r * Math.sin(a)).toFixed(2)}`;
};
// soccer ball seams: a centre pentagon with five spokes
const SOCCER = [0, 1, 2, 3, 4].map((i) => `kL ${pol(12, 12, 3.4, -90 + i * 72)} ${pol(12, 12, 6.8, -90 + i * 72)}`).join('; ');

export const nature = {
  _: { anim: 'jiggle', sound: 'boing' },
  cat: ['pet kitten animal', 'aG 4.5 10 5 3.5 10.5 7.5; aG 19.5 10 19 3.5 13.5 7.5; bR 4 7 16 13.5 4; dE 9 13 1.1 1.5; dE 15 13 1.1 1.5; kL 11 16.5 12 17.3 13 16.5', { nh: 1 }],
  dog: ['pet puppy animal', 'bR 5 5 14 15 4.5; aR 3 6 4.5 9 2.2; aR 16.5 6 4.5 9 2.2; dE 9.5 11.5 1.1 1.5; dE 14.5 11.5 1.1 1.5; dR 10.5 14.5 3 2.2 1.1', { nh: 1 }],
  rabbit: ['bunny easter animal', 'aR 7 3 3.5 8 1.75; aR 13.5 3 3.5 8 1.75; bR 4.5 8 15 12.5 4.5; dE 9 13 1.1 1.5; dE 15 13 1.1 1.5; kL 11 16.5 12 17.3 13 16.5', { nh: 1 }],
  bird: ['chick tweet animal', 'lL 9.5 19 9.5 21; lL 13.5 19 13.5 21; aG 18 10.5 21.5 12 18 13.5; bR 5 6 13 13 4; dC 13.5 10.5 1.2; aP M7.5 13H12V14.5a2.25 2.25 0 0 1-4.5 0Z', { nh: 1 }],
  fish: ['sea ocean animal food', 'bP M3 12C6 7 12 6 16 9.5L21 6V18L16 14.5C12 18 6 17 3 12Z; dC 8 11 1.2; kP M12 9.5Q13 12 12 14.5', { anim: 'wave', nh: 1 }],
  penguin: ['winter ice animal chunk chums', 'sR 5 3 14 18 6; wR 7.5 7.5 9 12 4; dC 10 10 1; dC 14 10 1; aG 10.5 12 13.5 12 12 14', { nh: 1 }],
  frog: ['toad pond animal', 'bR 4 7 16 12.5 5; wC 8 6.5 2.5; wC 16 6.5 2.5; dC 8 6.5 1; dC 16 6.5 1; kP M8.5 14a4 3 0 0 0 7 0', { nh: 1 }],
  turtle: ['tortoise slow animal', 'aC 18.5 12 2.3; lL 7.5 15.5 6.5 18; lL 16.5 15.5 17.5 18; bP M4 15.5a7.5 7.5 0 0 1 15 0Z; kL 8.5 15.5 10 10.5 13 10.5 14.5 15.5', { nh: 1 }],
  bee: ['insect honey buzz', 'wE 9 5.5 3 2.3; wE 15 5.5 3 2.3; lL 19 13.5 21 13.5; bR 5 8 14 11 5.5; kL 10 8.3 10 18.7; kL 14 8.3 14 18.7', { anim: 'shake', nh: 1 }],
  butterfly: ['insect wings nature', 'bP M12 8C9 3 3.5 3.5 3.5 8S7 13 12 12Z; bP M12 8C15 3 20.5 3.5 20.5 8S17 13 12 12Z; aP M12 12C8 12 4.5 14 5.5 17.5S10 19 12 15Z; aP M12 12C16 12 19.5 14 18.5 17.5S14 19 12 15Z; lL 12 6.5 12 19', { anim: 'wave', nh: 1 }],
  snail: ['slow shell garden', 'lL 4.5 16.5 4.5 11; lL 4.5 11 3.5 8.5; lL 4.5 11 6.5 8.5; aR 3 16.5 17.5 4 2; bC 13 11 6.5; kP M13 11a2.5 2.5 0 1 0 2.5-2.5', { nh: 1 }],
  octopus: ['sea tentacles animal', 'lL 6.5 14 6 18.5; lL 10 14 9.5 20; lL 14 14 14.5 20; lL 17.5 14 18 18.5; bP M5 13a7 7 0 0 1 14 0V14.5H5Z; dC 9.5 10 1.1; dC 14.5 10 1.1', { nh: 1 }],
  paw: ['pet print animal track', 'bE 12 15.5 4.5 4; bC 6 10 2; bC 9.5 6 2; bC 14.5 6 2; bC 18 10 2', { nh: 1 }],
  bone: ['dog treat skeleton', 'bC 5.5 9.5 2.3; bC 5.5 14.5 2.3; bC 18.5 9.5 2.3; bC 18.5 14.5 2.3; bR 5.5 10 13 4 1', { nh: 1 }],
  feather: ['quill light bird', 'bP M19.5 4.5C12 4.5 6.5 9 6.5 17.5H11C17 15.5 19.5 10 19.5 4.5Z; lL 4 20 14 10', { anim: 'float', nh: 1 }],
  cactus: ['desert plant succulent', 'lP M9.5 13.5H7a2.5 2.5 0 0 1-2.5-2.5V8.5; lP M14.5 11.5H17a2.5 2.5 0 0 0 2.5-2.5V6.5; bR 9.5 3.5 5 17 2.5; lL 5 20.5 19 20.5', { nh: 1 }],
  mushroom: ['fungus forest toadstool', 'wR 9 12 6 8.5 2; aP M3.5 12.5a8.5 8 0 0 1 17 0Z; wC 9 9 1.3; wC 14.5 8 1.3', { nh: 1 }],
  sprout: ['seedling grow plant eco', 'lL 12 21 12 11; bP M12 12C12 8 9.5 5.5 4.5 5.5C4.5 9.5 7 12 12 12Z; aP M12 10C12 6.5 14.5 4 19.5 4C19.5 7.5 17 10 12 10Z', { anim: 'wave', nh: 1 }],
  clover: ['luck shamrock four leaf', 'lL 12 12 16.5 20.5; bC 8.7 8.7 3.3; bC 15.3 8.7 3.3; bC 8.7 15.3 3.3; bC 15.3 15.3 3.3', { anim: 'spin', nh: 1 }],
  'palm-tree': ['beach tropical island', 'lP M12 9C12.5 13 12 17 10.5 20.5; bP M12 9C10 5 6 4 3.5 6C7 6 9.5 7 12 9Z; bP M12 9C14 5 18 4 20.5 6C17 6 14.5 7 12 9Z; aP M12 9C9 9 5.5 11 5 14.5C8 12.5 10 11 12 9Z; aP M12 9C15 9 18.5 11 19 14.5C16 12.5 14 11 12 9Z; lL 7.5 20.5 15.5 20.5', { anim: 'wave', nh: 1 }],
  'pine-tree': ['christmas forest evergreen', 'aR 10.5 17 3 4 .6; bG 12 3 18 10 15 10 19.5 17 4.5 17 9 10 6 10', { anim: 'wave', nh: 1 }],
  acorn: ['nut oak autumn', 'lL 12 5.5 12 3.5; bP M6.5 10H17.5V12a5.5 7 0 0 1-11 0Z; aP M5.5 10a6.5 4.5 0 0 1 13 0Z', { nh: 1 }],
  shell: ['beach sea clam', 'bP M3.5 15.5L12 4L20.5 15.5C18 19 15 20.5 12 20.5S6 19 3.5 15.5Z; kL 12 4 12 20.5; kL 12 4 7.5 19; kL 12 4 16.5 19', { nh: 1 }],
};

export const health = {
  _: { anim: 'beat', sound: 'boing' },
  'heart-pulse': ['health heartbeat cardio vital', `${HEART}; kL 6 12.5 9.5 12.5 11 9.5 13 15.5 14.5 12.5 18 12.5`],
  pill: ['medicine capsule drug tablet', 'aP M12 8.5H8.5a3.5 3.5 0 0 0 0 7H12Z @rotate(-45 12 12); bP M12 8.5H15.5a3.5 3.5 0 0 1 0 7H12Z @rotate(-45 12 12)', { anim: 'jiggle' }],
  syringe: ['injection vaccine shot', 'lL 7.75 16.25 3.5 20.5; lL 16.25 7.75 19.5 4.5; lL 18 3 21 6; bG 14 5.5 18.5 10 10 18.5 5.5 14; kL 11 8.5 12.5 10; kL 9 10.5 10.5 12', { anim: 'jiggle' }],
  stethoscope: ['doctor checkup medical', 'lP M5 3.5V8.5a4.5 4.5 0 0 0 9 0V3.5; lP M9.5 13V15.5a4 4 0 0 0 8 0V13; bC 17.5 11 2.5', { anim: 'tilt' }],
  bandage: ['plaster first aid wound', 'bR 3.5 8 17 8 4 @rotate(-45 12 12); wR 9 9 6 6 1 @rotate(-45 12 12); dC 12 10.6 .7; dC 10.6 12 .7; dC 13.4 12 .7; dC 12 13.4 .7', { anim: 'jiggle' }],
  'first-aid': ['medical kit emergency', 'lP M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5H13.5A1.5 1.5 0 0 1 15 5V6.5; bR 3 6.5 18 13.5 2.5; wP M10.5 9.5H13.5V12H16V15H13.5V17.5H10.5V15H8V12H10.5Z', { anim: 'bounce', nh: 1 }],
  brain: ['mind think smart ai', 'bP M12 5a3 3 0 0 0-5.5 1.5a3 3 0 0 0-2.5 4.5a3.5 3.5 0 0 0 1 6a3 3 0 0 0 4 2.5a2.5 2.5 0 0 0 3 .5Z; aP M12 5a3 3 0 0 1 5.5 1.5a3 3 0 0 1 2.5 4.5a3.5 3.5 0 0 1-1 6a3 3 0 0 1-4 2.5a2.5 2.5 0 0 1-3 .5Z', { anim: 'pop', nh: 1 }],
  tooth: ['dental dentist teeth', 'wP M12 6C10 4 6.5 3.5 5 5.5C3.5 7.5 4.5 10.5 6 13C7 15 7 20.5 9 20.5C11 20.5 10.5 15 12 15S13 20.5 15 20.5S17 15 18 13C19.5 10.5 20.5 7.5 19 5.5C17.5 3.5 14 4 12 6Z', { anim: 'jiggle' }],
  dna: ['genetics science helix', 'lP M7 3.5C7 8.5 17 8.5 17 12S7 15.5 7 20.5; lP M17 3.5C17 8.5 7 8.5 7 12S17 15.5 17 20.5; lL 9 6 15 6; lL 9 18 15 18', { anim: 'spin' }],
  'pill-bottle': ['prescription pharmacy medicine', 'aR 6 3 12 4 1; bR 7 7 10 14 2; wR 9 11 6 5 1', { anim: 'jiggle' }],
  ambulance: ['emergency hospital vehicle', 'bR 2.5 7 13 10 1.5; aP M15.5 10H18.5L21 13V17H15.5Z; wC 7 17.5 2.2; wC 17.5 17.5 2.2; aP M8 9.5H10V11H11.5V13H10V14.5H8V13H6.5V11H8Z', { anim: 'nudge-right', sound: 'zap' }],
  virus: ['germ bacteria infection', 'lL 12 3 12 6; lL 12 18 12 21; lL 3 12 6 12; lL 18 12 21 12; lL 5.6 5.6 7.8 7.8; lL 16.2 16.2 18.4 18.4; lL 5.6 18.4 7.8 16.2; lL 16.2 7.8 18.4 5.6; bC 12 12 6; dC 10 10.5 1.1; dC 14 13.5 1.1', { anim: 'spin' }],
  'weight-scale': ['weigh fitness bathroom', 'bR 3.5 3.5 17 17 4; wR 7 6.5 10 4.5 2; kL 12 10.5 13 8', { anim: 'bounce' }],
  'eye-test': ['vision optician glasses', 'lL 3 11 6.5 11; lL 17.5 11 21 11; lP M10 11.5a2 2 0 0 1 4 0; bC 6.5 13 3.5; bC 17.5 13 3.5', { anim: 'tilt' }],
  'hand-heart': ['care charity donate love', 'lP M3 14.5H6l4.5 2.5H15a1.8 1.8 0 0 0 0-3.5H11; lP M15 15.5l4-2a1.8 1.8 0 0 1 2 2.8L15 20.5H5L3 19; aP M15 11c-2.6-1.6-3.5-2.8-3.5-4.2a1.8 1.8 0 0 1 3.5-.6a1.8 1.8 0 0 1 3.5.6c0 1.4-.9 2.6-3.5 4.2Z'],
  bed: ['sleep rest hospital night', 'lL 3.5 5 3.5 20; lL 20.5 14 20.5 20; lL 3.5 17.5 20.5 17.5; bR 3.5 12.5 17 5 1.5; aR 6 9 5.5 3.5 1.5', { anim: 'squish' }],
};

export const sports = {
  _: { anim: 'bounce', sound: 'boing' },
  soccer: ['football ball game', `bC 12 12 9; aG ${ngon(12, 12, 3.4, 5)}; ${SOCCER}`, { anim: 'spin' }],
  basketball: ['ball hoop game', 'aC 12 12 9; kL 12 3 12 21; kL 3 12 21 12; kP M6.2 5.2a9 9 0 0 1 0 13.6; kP M17.8 5.2a9 9 0 0 0 0 13.6', { anim: 'spin' }],
  football: ['american rugby ball', 'aE 12 12 9 5.5 @rotate(-45 12 12); kL 9.8 14.2 14.2 9.8; kL 10.6 11.6 12.4 13.4; kL 11.6 10.6 13.4 12.4', { anim: 'spin' }],
  baseball: ['ball softball game', 'wC 12 12 9; kP M7 4.5C9.5 8 9.5 16 7 19.5; kP M17 4.5C14.5 8 14.5 16 17 19.5', { anim: 'spin' }],
  tennis: ['ball racket court', 'bC 12 12 9; kP M5.5 5.8C9.5 9 9.5 15 5.5 18.2; kP M18.5 5.8C14.5 9 14.5 15 18.5 18.2', { anim: 'spin' }],
  dumbbell: ['gym fitness weights workout', 'bR 3 8.5 3 7 1; aR 5.5 6 3.5 12 1.2; lL 9 12 15 12; aR 15 6 3.5 12 1.2; bR 18 8.5 3 7 1', { sound: 'thud' }],
  whistle: ['referee coach sport', 'lL 8 3 8 5; bP M8.5 7.5H20.5V11.5H13.5V12.5A5 5 0 1 1 8.5 7.5Z; wC 8.5 12.5 1.8', { anim: 'shake', sound: 'zap', nh: 1 }],
  golf: ['flag hole course', 'lL 8 3.5 8 19.5; bG 8 3.5 17 7 8 10.5; aE 9 19.5 5.5 1.5', { anim: 'wave', nh: 1 }],
  'ping-pong': ['table tennis paddle', 'aG 13.5 15 15.5 13 20.5 18 18.5 20; bC 10 10 6.5; wC 18.5 5 2'],
  skateboard: ['skate board ride', 'bR 3 9 18 4 2; lL 7 13 7 15; lL 17 13 17 15; wC 7 16.5 1.8; wC 17 16.5 1.8', { anim: 'nudge-right' }],
  'boxing-glove': ['fight punch boxing', 'bP M6 11V8a5 5 0 0 1 5-5H14a5 5 0 0 1 5 5V13a5 5 0 0 1-5 5H8a2 2 0 0 1-2-2Z; aR 6 17 10 4 1; kP M6 11.5H11V9', { anim: 'shake', sound: 'thud', nh: 1 }],
  kite: ['fly wind toy', 'bG 12 3 18 9.5 12 17 6 9.5; kL 12 3 12 17; kL 6 9.5 18 9.5; lP M12 17Q10.5 19 12 21', { anim: 'float', sound: 'whoosh', nh: 1 }],
  'playing-cards': ['cards poker game deck', 'aR 3.5 5.5 10 14 2 @rotate(-12 8.5 12.5); bR 10 4 10 15 2; aP M15 14.5c-2-1.3-2.7-2.2-2.7-3.2a1.35 1.35 0 0 1 2.7-.4a1.35 1.35 0 0 1 2.7.4c0 1-.7 1.9-2.7 3.2Z', { anim: 'flip' }],
  'chess-pawn': ['chess game strategy piece', 'bC 12 7 3; bP M9 12H15L16.5 17H7.5Z; aR 5.5 17 13 3.5 1.2', { anim: 'jiggle' }],
  bowling: ['ball pins alley', 'sC 12 12 9; dC 9.5 9 1; dC 13 7.8 1; dC 12.5 11.5 1', { anim: 'spin' }],
  'flag-checkered': ['race finish line', 'lL 5 3.5 5 21; bR 5 4.5 14 9 1; dR 5 4.5 3.5 3 0; dR 12 4.5 3.5 3 0; dR 8.5 7.5 3.5 3 0; dR 15.5 7.5 3.5 3 0; dR 5 10.5 3.5 3 0; dR 12 10.5 3.5 3 0', { anim: 'wave', nh: 1 }],
  running: ['run jog exercise shoe', 'bP M3.5 15.5L6 7.5H10L11.5 10H14.5C18 10 20.5 12.5 20.5 15.5V17.5H3.5Z; aR 3 17.5 18 3 1; kL 9 12.5 12.5 12.5', { anim: 'nudge-right', nh: 1 }],
};

export const education = {
  _: { anim: 'tilt', sound: 'chime' },
  'graduation-cap': ['school graduate university degree', 'aP M7 12V16C7 17.5 9.5 19 12 19S17 17.5 17 16V12; bG 12 5 21 9.5 12 14 3 9.5; lL 19.5 10.5 19.5 15', { anim: 'bounce', nh: 1 }],
  backpack: ['school bag travel', 'lP M9 5.5V4.5a1.5 1.5 0 0 1 1.5-1.5H13.5A1.5 1.5 0 0 1 15 4.5V5.5; bR 5 5.5 14 15.5 4; aR 8 13 8 5 1.2; kL 8 15.5 16 15.5'],
  microscope: ['science lab biology', 'lL 5 20.5 19 20.5; lL 9 17.5 15 17.5; lP M14.5 17.5a5.5 5.5 0 0 0 1.5-9.5; bR 8 3 4.5 11 1.2 @rotate(-30 10.25 8.5); aR 9.5 13.5 3 4 .8', { nh: 1 }],
  flask: ['chemistry lab science experiment', 'lL 9 3.5 15 3.5; bP M10 3.5V9L4.5 18.5A1.5 1.5 0 0 0 5.8 20.5H18.2A1.5 1.5 0 0 0 19.5 18.5L14 9V3.5Z; aP M7 14.5H17L19.5 18.5A1.5 1.5 0 0 1 18.2 20.5H5.8A1.5 1.5 0 0 1 4.5 18.5Z; dC 10 17 .9; dC 14 18 .7', { anim: 'jiggle', sound: 'boing', nh: 1 }],
  'test-tube': ['lab sample science', 'lL 7.5 3.5 16.5 3.5; bP M9 3.5V17a3 3 0 0 0 6 0V3.5Z; aP M9 12H15V17a3 3 0 0 1-6 0Z', { anim: 'jiggle', sound: 'boing', nh: 1 }],
  atom: ['science physics nuclear react', 'lE 12 12 9 3.5; lE 12 12 9 3.5 @rotate(60 12 12); lE 12 12 9 3.5 @rotate(120 12 12); bC 12 12 2.5', { anim: 'spin' }],
  chalkboard: ['blackboard teach class lesson', 'lL 7 20.5 9 16.5; lL 17 20.5 15 16.5; sR 3 4 18 12.5 1.5; kL 6.5 8 12 8; kL 6.5 11.5 10 11.5; wR 14 13 4 1.5 .4'],
  certificate: ['diploma award achievement', 'aG 14 17 13.5 21 16 19.8 18.5 21 18 17; bR 3 4 18 12.5 1.5; kL 6.5 7.5 17.5 7.5; kL 6.5 10.5 12 10.5; aC 16 15 3', { nh: 1 }],
  'book-a': ['dictionary alphabet reading', 'bP M5 4.5A1.5 1.5 0 0 1 6.5 3H19V18H6.5A1.5 1.5 0 0 0 5 19.5Z; wP M5 19.5A1.5 1.5 0 0 0 6.5 21H19V18H6.5A1.5 1.5 0 0 0 5 19.5Z; kL 9.5 14 12 7 14.5 14; kL 10.3 11.8 13.7 11.8', { nh: 1 }],
  pencil: ['write draw school', 'aG 16 3.5 20.5 8 18.5 10 14 5.5; bG 14 5.5 18.5 10 8 20.5 3.5 20.5 3.5 16; kL 3.5 16 8 20.5', { anim: 'wave', nh: 1 }],
  telescope: ['astronomy stars space look', 'lL 11 13 8 20.5; lL 11 13 14 20.5; bG 4 12.5 16.5 6 18.5 10 6 16.5; aG 16 4.5 19.5 3 21 7.5 18 9', { nh: 1 }],
  'globe-stand': ['geography world school', 'lP M18 5A8 8 0 0 1 7 17; lL 12 18 12 21; lL 8.5 21 15.5 21; bC 11 10 6', { anim: 'spin' }],
};

export const home = {
  _: { anim: 'bounce', sound: 'pop' },
  sofa: ['couch living room furniture', 'bR 5 7 14 7 2; aR 3 10 4 8 1.5; aR 17 10 4 8 1.5; bR 5.5 12.5 13 5.5 1; lL 5 18 5 20; lL 19 18 19 20', { nh: 1 }],
  lamp: ['light desk furniture', 'bG 8 3.5 16 3.5 19 11 5 11; lL 12 11 12 19; aR 7.5 18.5 9 2.5 1', { anim: 'pop', sound: 'click', nh: 1 }],
  door: ['entrance exit room', 'lL 3 21 21 21; bR 5.5 3 13 18 1.5; dC 15.5 12.5 1.1', { anim: 'squish' }],
  'door-open': ['enter leave exit room', 'lP M13.5 3.5H18.5V20.5H13.5; bG 5.5 4.5 13.5 3 13.5 21 5.5 19.5; dC 11 12.5 1', { anim: 'squish', nh: 1 }],
  bathtub: ['bath bathroom wash', 'lP M6 11V5.5a2 2 0 0 1 4 0; lL 6 19 5 21; lL 18 19 19 21; bP M3 11H21V14.5a4.5 4.5 0 0 1-4.5 4.5H7.5A4.5 4.5 0 0 1 3 14.5Z', { nh: 1 }],
  shower: ['bathroom wash water', 'lP M5 21V7.5a4.5 4.5 0 0 1 9 0; aP M9.5 11a4.5 4.5 0 0 1 9 0Z; DC 11 14 .9; DC 14 14.5 .9; DC 17 14 .9; DC 12.5 17.5 .9; DC 15.5 17.5 .9', { anim: 'jiggle', nh: 1 }],
  fridge: ['refrigerator kitchen cold', 'bR 5.5 3 13 18 2; kL 5.5 9.5 18.5 9.5; kL 8.5 5.5 8.5 7.5; kL 8.5 12 8.5 15'],
  'washing-machine': ['laundry clothes wash', 'bR 4 3 16 18 2; kL 4 7.5 20 7.5; dC 7 5.25 .9; dC 10 5.25 .9; sC 12 14 4; kP M9.5 14.5a2.5 2.5 0 0 0 5 0', { anim: 'shake' }],
  fan: ['cooling air ventilator', 'bP M12 12C12 7 13.5 3.5 16 4S16 10 12 12Z; bP M12 12C12 7 13.5 3.5 16 4S16 10 12 12Z @rotate(120 12 12); bP M12 12C12 7 13.5 3.5 16 4S16 10 12 12Z @rotate(240 12 12); wC 12 12 2', { anim: 'spin', sound: 'whoosh', nh: 1 }],
  chair: ['seat furniture sit', 'aR 6.5 3 11 9 2; bR 5 12 14 3.5 1; lL 7 15.5 6 21; lL 17 15.5 18 21', { nh: 1 }],
  'potted-plant': ['houseplant pot decor', 'bP M12 12C12 8 9.5 5 5 5C5 9 7.5 12 12 12Z; bP M12 10C12 6.5 14.5 3.5 19 3.5C19 7.5 16.5 10 12 10Z; lL 12 9.5 12 14; aP M6.5 14H17.5L16 20.5H8Z', { anim: 'wave', nh: 1 }],
  broom: ['sweep clean chores', 'lL 20 4 12.5 11.5; bG 10 9 15 14 9.5 21 3 21 3 14.5; kL 6 19.5 9.5 16; kL 8.5 20.5 11.5 17.5', { anim: 'wave', sound: 'whoosh', nh: 1 }],
  microwave: ['oven kitchen heat', 'bR 3 5 18 14 2; wR 5.5 7.5 9 9 1; dC 17.5 9 .9; kL 17.5 12 17.5 16'],
  kettle: ['tea boil kitchen', 'lP M16 11.5h1.5a2.5 2.5 0 0 1 0 5H16.5; lP M6 10.5L3.5 7.5; bP M6 9H16L17 20H5Z; aP M8 9a3 3 0 0 1 6 0Z', { anim: 'jiggle', nh: 1 }],
  stairs: ['steps staircase levels', 'bP M3 20.5H21V4H16V8.5H11.5V12.5H7V16.5H3Z', { anim: 'nudge-up', nh: 1 }],
  fireplace: ['cozy winter warm chimney', 'bR 3.5 6 17 14.5 1; wP M7.5 20.5V14a4.5 4.5 0 0 1 9 0V20.5Z; aR 3 3.5 18 3 1; aP M12 20c-1.7 0-2.6-1.1-2.6-2.4c0-1.6 1.5-2.4 1.9-4c1.1.8 3.3 2.3 3.3 4c0 1.3-.9 2.4-2.6 2.4Z', { anim: 'squish', nh: 1 }],
  candle: ['light flame cozy', 'aP M12 3c1.3 1.5 2 2.6 2 3.6a2 2 0 0 1-4 0c0-1 .7-2.1 2-3.6Z; lL 12 8.5 12 10; bR 8.5 10 7 10.5 1.5', { anim: 'squish' }],
  utensils: ['fork knife restaurant dining', 'lL 7 3.5 7 20.5; lP M4.5 3.5V8a2.5 2.5 0 0 0 5 0V3.5; lL 17.5 13 17.5 20.5; bP M17.5 3.5C15 5 14.5 10 15.5 13H17.5Z', { anim: 'jiggle', nh: 1 }],
  window: ['glass frame house', 'bR 4 3.5 16 17 1.5; kL 12 3.5 12 20.5; kL 4 12 20 12'],
};

export const social = {
  _: { anim: 'pop', sound: 'pop' },
  repost: ['retweet share again boost', 'lP M4 11V9.5a3 3 0 0 1 3-3H18; lL 15 3.5 18 6.5 15 9.5; lP M20 13V14.5a3 3 0 0 1-3 3H6; lL 9 20.5 6 17.5 9 14.5', { anim: 'spin' }],
  live: ['streaming broadcast on air', 'lP M6 6.5a8 8 0 0 0 0 11; lP M18 6.5a8 8 0 0 1 0 11; lP M8.8 9.2a4 4 0 0 0 0 5.6; lP M15.2 9.2a4 4 0 0 1 0 5.6; aC 12 12 1.8'],
  broadcast: ['radio tower signal stream', 'lL 12 12 8 21; lL 12 12 16 21; lL 9.5 17 14.5 17; lP M7.5 5.5a6.5 6.5 0 0 0 0 9; lP M16.5 5.5a6.5 6.5 0 0 1 0 9; bC 12 10 2.3'],
  'share-up': ['export send share sheet', 'lP M8 9.5H6.5A1.5 1.5 0 0 0 5 11V19.5A1.5 1.5 0 0 0 6.5 21H17.5A1.5 1.5 0 0 0 19 19.5V11a1.5 1.5 0 0 0-1.5-1.5H16; lL 12 14 12 3.5; lL 8.5 7 12 3.5 15.5 7', { anim: 'nudge-up' }],
  'emoji-add': ['reaction smile add', 'bP M19.5 11.5A8 8 0 1 1 12 3.5; dC 9 10 1.1; dC 14 10 1.1; kP M8.5 14a4 4 0 0 0 6 0; lL 19 3 19 8; lL 16.5 5.5 21.5 5.5', { nh: 1 }],
  poll: ['vote survey options', 'bR 3 4 18 16 2.5; wR 6 7 11 2.5 1; wR 6 10.75 7 2.5 1; wR 6 14.5 9 2.5 1'],
  followers: ['audience fans community', 'bR 9 3.5 6 6 2; aR 3 8 5 5 1.7; aR 16 8 5 5 1.7; bP M6.5 20.5V18a4 4 0 0 1 4-4H13.5a4 4 0 0 1 4 4V20.5Z', { nh: 1 }],
  'user-circle': ['profile account avatar', 'bC 12 12 9; wC 12 10 3; kP M6.5 18a6.5 6.5 0 0 1 11 0'],
  'user-search': ['find person lookup', `${USER_GAP}; lL 18 18 20.5 20.5; aC 15.5 15.5 3.3`, { nh: 1 }],
  'user-cog': ['account settings profile', `${USER_GAP}; aG ${star(16.5, 16.5, 4.2, 3, 8)}; wC 16.5 16.5 1.3`, { nh: 1 }],
  'user-star': ['favorite vip member', `${USER_GAP}; aG ${star(16.5, 16.8, 4.4, 2)}`, { nh: 1 }],
  'users-group': ['team people crowd', 'bR 9 3.5 6 6 2; aR 3 5.5 5 5 1.7; aR 16 5.5 5 5 1.7; aP M2.5 17V15a3 3 0 0 1 3-3H7; aP M21.5 17V15a3 3 0 0 0-3-3H17; bP M6.5 20.5V16a3 3 0 0 1 3-3H14.5a3 3 0 0 1 3 3V20.5Z', { nh: 1 }],
  handshake: ['deal agreement partner trust', 'lP M2.5 7.5L6 6.5L11 11; lP M21.5 7.5L18 6.5L13.5 8.5L10 8.5a1.5 1.5 0 0 0 0 3H13; bP M6 9L4 15L9 19.5a1.8 1.8 0 0 0 2.5-.3L18 13.5L20 15L21.5 8L18 6.5Z', { nh: 1 }],
  comment: ['reply discuss feedback', 'bP M4 5.5A1.5 1.5 0 0 1 5.5 4H18.5A1.5 1.5 0 0 1 20 5.5V15A1.5 1.5 0 0 1 18.5 16.5H8L4 20Z; kL 7.5 8.5 16.5 8.5; kL 7.5 12 13 12'],
  'hand-wave': ['hello hi wave greeting', 'bP M8 20.5C5 18 3.5 15 3.5 11V8a1.5 1.5 0 0 1 3 0V11L7 4.5a1.5 1.5 0 0 1 3 0V10l.5-6a1.5 1.5 0 0 1 3 0V10l1-4.5a1.5 1.5 0 0 1 3 .5L16 12l2-2a1.5 1.5 0 0 1 2 2.2L14.5 20.5Z', { anim: 'wave', nh: 1 }],
};

export const weatherMore = {
  sunrise: ['morning dawn sun up', 'lL 12 2.5 12 6; lL 9.5 4.5 12 2.5 14.5 4.5; lL 4.5 11.5 5.8 12.8; lL 19.5 11.5 18.2 12.8; lL 3 20 21 20; bP M6.5 18a5.5 5.5 0 0 1 11 0Z', { anim: 'nudge-up', nh: 1 }],
  sunset: ['evening dusk sun down', 'lL 12 2.5 12 6; lL 9.5 4 12 6 14.5 4; lL 4.5 11.5 5.8 12.8; lL 19.5 11.5 18.2 12.8; lL 3 20 21 20; aP M6.5 18a5.5 5.5 0 0 1 11 0Z', { anim: 'nudge-down', nh: 1 }],
  'cloud-fog': ['mist haze weather', `${RAIN_CLOUD}; lL 4 18 14 18; lL 8 21 20 21`],
  'cloud-drizzle': ['light rain weather', `${RAIN_CLOUD}; DC 8 18.5 1; DC 12 20 1; DC 16 18.5 1`],
  'cloud-moon': ['night cloudy weather', 'aP M20.5 9A5 5 0 0 1 13 4.2A5.5 5.5 0 0 0 20.5 9Z; bP M7 20H16.5a3.5 3.5 0 0 0 .5-7a5 5 0 0 0-9.7-1.3A4 4 0 0 0 7 20Z', { nh: 1 }],
  'cloud-hail': ['ice storm weather', `${RAIN_CLOUD}; wC 8 18.5 1.5; wC 12 20 1.5; wC 16 18.5 1.5`],
  tornado: ['storm twister wind', 'lL 3.5 5 20.5 5; lL 5.5 9 18.5 9; lL 8 13 16 13; lL 10 17 14.5 17; lL 11.5 20.5 12.5 20.5', { anim: 'shake' }],
  'moon-star': ['night sleep dream', 'bP M17 15.5A7.5 7.5 0 1 1 8.5 4.5A6 6 0 0 0 17 15.5Z; aG 18 3 18.8 5.2 21 6 18.8 6.8 18 9 17.2 6.8 15 6 17.2 5.2', { anim: 'tilt', nh: 1 }],
  comet: ['space meteor shooting star', 'lL 3.5 11 10 13.5; lL 6 6 11.5 11.5; lL 11 3.5 13.5 10; bC 15.5 15.5 5', { anim: 'nudge-right' }],
  icicles: ['winter ice frozen cold', 'lL 3 4 21 4; wG 4 4 9 4 6.5 12; wG 9.5 4 14 4 11.75 16; wG 14.5 4 20 4 17.25 10', { anim: 'jiggle' }],
};

export const peopleMore = {
  'face-love': ['heart eyes crush emoji chum', `${HEAD}; aP M9 12c-1.6-1-2.2-1.8-2.2-2.6a1.1 1.1 0 0 1 2.2-.3a1.1 1.1 0 0 1 2.2.3c0 .8-.6 1.6-2.2 2.6Z; kP M9 12c-1.6-1-2.2-1.8-2.2-2.6a1.1 1.1 0 0 1 2.2-.3a1.1 1.1 0 0 1 2.2.3c0 .8-.6 1.6-2.2 2.6Z; aP M15 12c-1.6-1-2.2-1.8-2.2-2.6a1.1 1.1 0 0 1 2.2-.3a1.1 1.1 0 0 1 2.2.3c0 .8-.6 1.6-2.2 2.6Z; kP M15 12c-1.6-1-2.2-1.8-2.2-2.6a1.1 1.1 0 0 1 2.2-.3a1.1 1.1 0 0 1 2.2.3c0 .8-.6 1.6-2.2 2.6Z; kP M8.5 14.5C10 16.8 14 16.8 15.5 14.5`, { anim: 'beat' }],
  'face-cry': ['tears sad emoji chum', `${HEAD}; ${EYES}; sP M8.3 13.5c.8 1 1.2 1.7 1.2 2.3a1.2 1.2 0 0 1-2.4 0c0-.6.4-1.3 1.2-2.3Z; kP M10 17C11 16 13 16 14 17`, { anim: 'shake' }],
  'face-silly': ['tongue playful emoji chum', `${HEAD}; ${EYES}; kL 8.5 14 15.5 14; aP M11 14H15V16a2 2 0 0 1-4 0Z`, { anim: 'jiggle' }],
  'face-thinking': ['hmm wonder emoji chum', `${HEAD}; ${EYES}; kL 7 7 10.5 7.5; kL 10 15.5 15 14.5`, { anim: 'tilt' }],
  'face-party': ['celebrate birthday emoji chum', `aG 12 1 16 6.5 8 6.5; ${HEAD}; ${EYES}; kP M8.5 14C10 16.3 14 16.3 15.5 14`, { anim: 'bounce' }],
  'face-dizzy': ['confused spin emoji chum', `${HEAD}; kL 7.5 9 10 11.5; kL 10 9 7.5 11.5; kL 14 9 16.5 11.5; kL 16.5 9 14 11.5; dE 12 15.5 1.6 1.8`, { anim: 'spin' }],
  'face-sick': ['ill unwell emoji chum', `${HEAD}; ${EYES}; wR 7 13 10 4.5 1.5; kL 7 15.25 17 15.25`, { anim: 'jiggle' }],
  'face-star': ['starstruck amazed emoji chum', `${HEAD}; aG ${star(9, 10.5, 2.3, 1)}; kG ${star(9, 10.5, 2.3, 1)}; aG ${star(15, 10.5, 2.3, 1)}; kG ${star(15, 10.5, 2.3, 1)}; kP M8.5 14C10 16.3 14 16.3 15.5 14`, { anim: 'pop' }],
  baby: ['infant child newborn', 'bC 12 12 8.5; ' + EYES.replace(/10\.5/g, '11.5') + '; kP M10 15.5a2.5 2.5 0 0 0 4 0; lP M12 3.5c-1 0-1.5 1-1 1.7', { anim: 'jiggle' }],
  accessibility: ['disability universal access', 'bC 12 12 9; wC 12 7.5 1.5; kP M7.5 10.5L12 11.5L16.5 10.5; kP M12 11.5V14L9.5 18; kP M12 14L14.5 18'],
  'person-standing': ['human body figure', 'bR 9.5 2.5 5 5 1.8; aP M7 10H17L15.5 15H14V21H10V15H8.5Z', { nh: 1 }],
  'user-heart': ['friend favorite contact love', `${USER_GAP}; aP M16.8 20.5c-2.6-1.6-3.5-2.8-3.5-4.2a1.8 1.8 0 0 1 3.5-.6a1.8 1.8 0 0 1 3.5.6c0 1.4-.9 2.6-3.5 4.2Z`, { nh: 1 }],
};

export const travelMore = {
  ship: ['cruise ferry boat ocean', 'lL 12 3 12 6.5; aR 8 6.5 8 5 1; bP M3.5 13H20.5L18.5 18.5H5.5Z; lP M3 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1; kL 6 11.5 18 11.5', { anim: 'tilt', nh: 1 }],
  helicopter: ['chopper fly aircraft', 'lL 3 4 17 4; lL 10 4 10 7; lL 15 12 21 12; lL 21 10 21 14; bR 4 7 12 9 4.5; wR 6 9 4 3.5 1; lL 7 16 7 19.5; lL 13 16 13 19.5; lL 4 19.5 16 19.5', { anim: 'float', nh: 1 }],
  scooter: ['kick ride transport', 'lL 16 4.5 18 18; lL 14 4.5 18 4.5; lL 6 18 16 18; wC 6 18 2.5; wC 18 18 2.5', { anim: 'nudge-right' }],
  motorcycle: ['bike motorbike ride', 'lP M5 17L9 10H14L19 17; lP M14 10L13 6.5H16; bR 8 10 7 4 1.5; wC 5 17 3; wC 19 17 3', { nh: 1 }],
  taxi: ['cab ride car', 'aR 9.5 3.5 5 3 .8; bP M3 13L5 7.5A2 2 0 0 1 6.9 6.5H17.1A2 2 0 0 1 19 7.5L21 13V17A1 1 0 0 1 20 18H4A1 1 0 0 1 3 17Z; wP M6.5 11.5L7.6 9H16.4L17.5 11.5Z; sR 5.5 16 4 4.5 1.2; sR 14.5 16 4 4.5 1.2', { nh: 1 }],
  'cable-car': ['gondola ski lift mountain', 'lL 3 3.5 21 6.5; lL 12 5 12 8; bR 5.5 8 13 12 2; wR 7.5 10 4 4 .8; wR 12.5 10 4 4 .8', { nh: 1 }],
  luggage: ['suitcase baggage travel trip', 'lP M9 6.5V4.5a1.5 1.5 0 0 1 1.5-1.5H13.5A1.5 1.5 0 0 1 15 4.5V6.5; bR 5.5 6.5 13 13 2; kL 9.5 6.5 9.5 19.5; kL 14.5 6.5 14.5 19.5; DC 8 21 1; DC 16 21 1'],
  passport: ['travel id document border', 'bR 5 3 14 18 2; wC 12 10 3.5; kL 12 6.5 12 13.5; kL 8.5 10 15.5 10; kL 9 17 15 17', { anim: 'flip' }],
  'plane-takeoff': ['departure flight airport', 'lL 3 20.5 21 20.5; bP M3.5 15.5L5 12L7.5 13.5L11 12L8 6.5L10 6L15.5 10.5L19 9.5a1.6 1.6 0 0 1 .9 3L5.5 17.5Z', { anim: 'nudge-up', nh: 1 }],
  'plane-landing': ['arrival flight airport', 'lL 3 20.5 21 20.5; bP M3.5 10.5L5.5 7.5L7.5 9.5L11.5 10.5L11 4.5L13 5L16 12L19.5 13a1.6 1.6 0 0 1-.8 3.1L4.5 12.5Z', { anim: 'nudge-down', nh: 1 }],
};

export const objectsMore = {
  award: ['ribbon rosette badge prize', 'aP M8.5 14L7 21L12 18.5L17 21L15.5 14Z; bC 12 9.5 6.5; wC 12 9.5 2.8', { anim: 'flip', sound: 'chime' }],
  scale: ['justice law balance legal', 'lL 12 4 12 20; lL 8 20 16 20; lL 5.5 7 18.5 7; lL 5.5 7 3 13.5; lL 5.5 7 8 13.5; lL 18.5 7 16 13.5; lL 18.5 7 21 13.5; bP M3 13.5H8a2.5 2.5 0 0 1-5 0Z; bP M16 13.5H21a2.5 2.5 0 0 1-5 0Z', { anim: 'tilt', nh: 1 }],
  glasses: ['spectacles read vision', 'lL 3 11 6.5 11; lL 17.5 11 21 11; lP M10 12a2 2 0 0 1 4 0; wC 6.5 13 3.5; wC 17.5 13 3.5', { anim: 'tilt' }],
  balloon: ['party birthday celebrate', 'lP M12 16.5C11 18 13 19 12 21; bE 12 9.5 6 7; aG 11 16.5 13 16.5 12 15', { anim: 'float' }],
  axe: ['tool wood chop', 'lL 18.5 5.5 6 18; bP M14 3.5L20.5 10L18 12.5C15 12 12.5 9.5 11.5 6Z', { anim: 'tilt', sound: 'thud', nh: 1 }],
  pickaxe: ['mine dig tool chunk chums', 'lL 6 18 14.5 9.5; bP M4 7.5C8 4 14.5 3.5 20.5 9.5C14.5 7 9 7 4 7.5Z', { anim: 'tilt', sound: 'thud', nh: 1 }],
  shovel: ['dig garden snow tool', 'lL 18 6 10.5 13.5; lL 16.5 4.5 19.5 7.5; bP M10.5 13.5L12.5 15.5L9 19a3 3 0 0 1-4.2-4.2Z', { anim: 'tilt', nh: 1 }],
  screwdriver: ['tool fix repair', 'lL 3.5 20.5 10.5 13.5; bR 10.5 6 4.5 10 1.5 @rotate(45 12.75 11)', { anim: 'spin', sound: 'click' }],
  flashlight: ['torch light beam', 'bR 9 9 6 12 1.5; aP M7 3.5H17L15 9H9Z; kL 12 12 12 14', { anim: 'pop', sound: 'click' }],
  bricks: ['wall build construction blocks', 'bR 3 4.5 8.5 5 1; aR 12.5 4.5 8.5 5 1; aR 3 10.5 4 4 1; bR 8 10.5 8 4 1; aR 17 10.5 4 4 1; bR 3 15.5 8.5 5 1; aR 12.5 15.5 8.5 5 1', { anim: 'bounce', sound: 'thud' }],
  'shield-sword': ['battle defend game armor', 'lL 4 4 20 20; lL 6.5 16 4 18.5; bP M13.5 5L19.5 7V12C19.5 15.5 17 18 13.5 19.5C10 18 7.5 15.5 7.5 12V7Z', { anim: 'shake', sound: 'zap' }],
  'mystery-box': ['gift surprise loot chunk chums', 'aR 3.5 7 17 4 1; bR 4.5 11 15 9.5 1.5; kL 12 7 12 20.5; lP M12 7C10 3 6 3.5 7.5 7; lP M12 7C14 3 18 3.5 16.5 7', { anim: 'bounce', sound: 'coin', nh: 1 }],
  'xp-orb': ['experience points level game', `sC 12 12 7; aG ${star(12, 12, 4, 1.8, 4)}; lL 12 2.5 12 4; lL 12 20 12 21.5; lL 2.5 12 4 12; lL 20 12 21.5 12`, { anim: 'float', sound: 'coin', nh: 1 }],
  lantern: ['light camp cozy', 'lP M9 4.5a3 3 0 0 1 6 0; aR 8 4.5 8 2.5 .8; bR 7 7 10 12 2; wR 9.5 9.5 5 7 1.5; aR 8 19 8 2 .6', { anim: 'tilt' }],
};

export const foodMore = {
  cherry: ['fruit berry sweet', 'lP M8 15C9 10 11 6 15.5 3.5; lP M16 15C15.5 11 15.5 7 15.5 3.5; aC 7.5 16.5 4; aC 16.5 16 4; bP M15.5 3.5c1.5 0 3.5 1 4 2.5c-1.5.5-3.5 0-4-2.5Z'],
  grapes: ['fruit wine bunch', 'lL 12 3.5 12 6; bP M12 5.5C13 4 15 3.5 17 4C16 5.5 14 6 12 5.5Z; sC 8 9 2.2; sC 12 9 2.2; sC 16 9 2.2; sC 10 13 2.2; sC 14 13 2.2; sC 12 17 2.2'],
  banana: ['fruit snack yellow', 'lL 6.5 4.5 6.5 3; bP M5 4.5C3.5 12 8 20 18 19.5C19.5 19.4 20 18 19 17.5C11 16 8 11 8.5 4.5C8.6 3.5 5.2 3.3 5 4.5Z', { anim: 'tilt' }],
  carrot: ['vegetable veggie healthy', 'bP M16 8C16 5.5 17 4 18.5 3.5C18.5 5 18 6.5 16 8Z; bP M16 8C18.5 8 20 7 20.5 5.5C19 5.5 17.5 6 16 8Z; aP M14.5 6.5A3.5 3.5 0 0 1 17.5 9.5L5 19.5C4.3 20 3.8 19.6 4.2 18.9Z; kL 9 14.5 10.5 15.5; kL 11.5 11.5 13 12.5'],
  citrus: ['lemon orange lime fruit', 'bC 12 12 9; wC 12 12 6.5; kL 12 5.5 12 18.5; kL 5.5 12 18.5 12; kL 7.4 7.4 16.6 16.6; kL 16.6 7.4 7.4 16.6', { anim: 'spin' }],
  strawberry: ['fruit berry sweet', 'aP M12 21C7 18 4.5 13.5 5 10C5.5 7 8.5 6.5 12 7.5C15.5 6.5 18.5 7 19 10C19.5 13.5 17 18 12 21Z; bG 7.5 7 12 4.5 16.5 7 12 9; dC 9.5 11.5 .7; dC 14.5 11.5 .7; dC 12 14 .7; dC 10 16.5 .7; dC 14 16.5 .7'],
  watermelon: ['fruit summer slice', 'bP M3 9.5a9 9 0 0 0 18 0Z; aP M5.5 9.5a6.5 6.5 0 0 0 13 0Z; dC 9 12 .8; dC 12 14 .8; dC 15 12 .8'],
  sandwich: ['lunch bread food', 'bG 3.5 14 12 5 20.5 14; aR 3 14 18 3 1.2; bR 3.5 17 17 3.5 1.2'],
  hotdog: ['sausage bun fast food', 'aR 3 8 18 5 2.5; bP M3 11H21V13.5A3.5 3.5 0 0 1 17.5 17H6.5A3.5 3.5 0 0 1 3 13.5Z; kP M6 10.3c1-.8 2-.8 3 0s2 .8 3 0s2-.8 3 0s2 .8 3 0'],
  popcorn: ['movie snack cinema', 'wC 8 6.5 2.5; wC 12 5 2.5; wC 16 6.5 2.5; bG 5 8 19 8 17 20.5 7 20.5; kL 10 8 10.5 20.5; kL 14 8 13.5 20.5'],
  candy: ['sweet treat sugar', 'aG 3 8 7 12 3 16; aG 21 8 17 12 21 16; bE 12 12 5.5 4.5', { anim: 'spin' }],
  lollipop: ['candy sweet sucker', 'lL 12 13.5 12 21; bC 12 8.5 5.5; kP M12 8.5a2 2 0 1 1 2 2', { anim: 'spin' }],
  'candy-cane': ['christmas sweet holiday chunk chums', 'bP M7.5 20V8a5 5 0 0 1 10 0V9.5a1.5 1.5 0 0 1-3 0V8a2 2 0 0 0-4 0V20a1.5 1.5 0 0 1-3 0Z; aG 7.5 13 10.5 11 10.5 13.5 7.5 15.5; aG 7.5 17.5 10.5 15.5 10.5 18 7.5 20; aG 8.5 5 11 3.6 12.5 6 10.6 6.6; aG 14.5 4 17 6 15.8 7.4 13.4 6', { anim: 'tilt' }],
  wine: ['glass drink alcohol', 'lL 12 13 12 20.5; lL 8.5 20.5 15.5 20.5; bP M7 3.5H17V8a5 5 0 0 1-10 0Z; aP M7.2 7.5H16.8a4.8 4.8 0 0 1-9.6 0Z', { anim: 'tilt', nh: 1 }],
  beer: ['drink pub cheers', 'lP M15 9h2a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5H15; bR 5 6 10 14.5 2; wR 4.5 4 11 4.5 2.25', { anim: 'tilt' }],
  'cup-soda': ['drink soft cola straw', 'lP M13 7L14.5 3.5H17; aR 5 6.5 14 3 1; bG 6 9.5 18 9.5 16.5 20.5 7.5 20.5', { anim: 'tilt', nh: 1 }],
  milk: ['carton dairy drink', 'bR 5.5 8 9.5 13 1; aG 5.5 8 8 4 16 4 15 8; sG 15 8 16 4 18.5 8 18.5 19.5 15 21', { nh: 1 }],
  bread: ['toast bakery slice', 'bP M5 10.5A3.5 3.5 0 0 1 7 4H17a3.5 3.5 0 0 1 2 6.5V19a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 19Z', { nh: 1 }],
  cheese: ['dairy slice wedge', 'bP M3 11L15 4L21 11V19.5H3Z; kL 3 11 21 11; aC 8 15 1.8; aC 15.5 14.5 1.5; aC 12.5 17.5 1', { nh: 1 }],
  soup: ['bowl hot meal', 'lP M8 8C8 6.5 9 6.5 9 5S8 3.5 8 3.5; lP M12 8C12 6.5 13 6.5 13 5S12 3.5 12 3.5; lP M16 8C16 6.5 17 6.5 17 5S16 3.5 16 3.5; bP M3 11H21a9 9 0 0 1-18 0Z', { nh: 1 }],
  'chef-hat': ['cook kitchen recipe', 'bP M7 14V20.5H17V14a3.5 3.5 0 0 0 1.5-6.7A4.5 4.5 0 0 0 12 4.5a4.5 4.5 0 0 0-6.5 2.8A3.5 3.5 0 0 0 7 14Z; kL 7 17 17 17', { nh: 1 }],
  cupcake: ['muffin dessert sweet', 'aP M6 12H18L16.5 20.5H7.5Z; bP M5 12a3 3 0 0 1 2-5a5 5 0 0 1 10 0a3 3 0 0 1 2 5Z; aC 12 4 1.3', { nh: 1 }],
  gingerbread: ['cookie christmas holiday chunk chums', 'aR 3.5 10.5 17 4 2; aC 12 6.5 3.5; aR 7.5 9.5 9 11.5 3; dC 10.7 6.2 .8; dC 13.3 6.2 .8; wC 12 13 .9; wC 12 16.5 .9', { anim: 'jiggle', nh: 1 }],
  mug: ['hot chocolate cocoa drink marshmallow', 'lP M16 10.5H17.5a2.5 2.5 0 0 1 0 5H16; bR 4.5 8 11.5 12.5 2.5; wR 6.5 5 3.5 3.5 1; wR 10.5 4.5 3.5 3.5 1', { anim: 'tilt' }],
  'fried-egg': ['breakfast egg sunny side', 'wP M12 4c4 0 8 2.5 8 7s-2 8.5-8 8.5S4 18 4 12.5S8 4 12 4Z; bC 12 12 3.5', { anim: 'jiggle', nh: 1 }],
  popsicle: ['ice lolly summer dessert', 'lL 12 16.5 12 21; aR 7.5 3.5 9 13 4.5', { anim: 'jiggle' }],
  drumstick: ['chicken meat leg', 'wC 5.5 18.5 1.6; wC 7.5 20 1.4; lL 7 18 10 15; aC 14 10 6', { anim: 'tilt' }],
};

export const chumsMore = {
  'chum-scarf': ['chunk chums winter character', 'bR 6 3 12 11 3; dE 10 8 1 1.4; dE 14 8 1 1.4; aR 4.5 13 15 3.5 1.5; aR 13 15.5 3.5 6 1.2; sR 7 16.5 10 4.5 1.5'],
  'chum-coin': ['chunk chums coin token money', 'bR 4 4 16 16 4.5; kL 12 8.5 12 15.5; dE 9 10 .9 1.2; dE 15 10 .9 1.2', { anim: 'flip', sound: 'coin' }],
  'snow-globe': ['winter christmas gift chunk chums', 'aR 5 17 14 4 1.2; wC 12 10.5 7.5; bR 9.5 10 5 5 1.2; DC 8 7 .8; DC 15.5 6 .8; DC 16.5 11 .8', { anim: 'shake', sound: 'chime' }],
  'christmas-tree': ['holiday xmas pine chunk chums', `aR 10.5 17 3 4 .6; bG 12 4 18 10 15 10 19.5 17 4.5 17 9 10 6 10; aG ${star(12, 3.6, 2.4, 1.1)}; DC 10 11.5 .9; DC 14.5 13.5 .9; DC 9 15 .9`, { anim: 'wave', nh: 1 }],
  ornament: ['christmas bauble decoration', 'lL 12 2.5 12 4; aR 10 4 4 2.5 .6; bC 12 13.5 7; kP M5.5 12c2 1.5 4.5 1.5 6.5 0s4.5-1.5 6.5 0', { anim: 'tilt', sound: 'chime' }],
  stocking: ['christmas sock gift holiday', 'wR 8 3 9 3.5 1; aP M8.5 6.5H16.5V13l2.5 2.5a2.6 2.6 0 0 1-3.6 3.6L10 13.5a5 5 0 0 1-1.5-3.5Z', { anim: 'jiggle', nh: 1 }],
  'santa-hat': ['christmas holiday cap', 'aP M5 15C6 9 9 4 14 4C17 4 19 6 19.5 9L16.5 9.5C16 8 15 7.5 14 8C11 9 10.5 12 10 15Z; wC 19.5 11 2; wR 3.5 15 13 4.5 2', { anim: 'tilt', nh: 1 }],
  'chum-face-mask': ['chunk chums ninja masked character', `${HEAD}; sR 3.5 8 17 5 0; wR 7.5 9.5 2.5 2 .6; wR 14 9.5 2.5 2 .6; dC 8.75 10.5 .7; dC 15.25 10.5 .7`],
};
