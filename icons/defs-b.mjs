// Icon drawings, part B: files, time, tech, shop.
import { BADGE, GLYPH } from './helpers.mjs';

const FILE = 'bP M6.5 3H14L19 8V19A2 2 0 0 1 17 21H6.5A2 2 0 0 1 4.5 19V5A2 2 0 0 1 6.5 3Z; aP M14 3V8H19Z';
const FILE_GAP = 'bP M11 21H6.5A2 2 0 0 1 4.5 19V5A2 2 0 0 1 6.5 3H14L19 8V11; aP M14 3V8H19Z';
const FOLDER_BACK = 'aP M3 6.5A2 2 0 0 1 5 4.5H9.5L11.5 7H19A2 2 0 0 1 21 9V17.5A2 2 0 0 1 19 19.5H5A2 2 0 0 1 3 17.5Z';
const FOLDER = `${FOLDER_BACK}; bP M3 10H21V17.5A2 2 0 0 1 19 19.5H5A2 2 0 0 1 3 17.5Z`;
const FOLDER_GAP = 'aP M11 19.5H5A2 2 0 0 1 3 17.5V6.5A2 2 0 0 1 5 4.5H9.5L11.5 7H19A2 2 0 0 1 21 9V11; bP M11 19.5H5A2 2 0 0 1 3 17.5V10H21V11';
const CAL_RINGS = 'lL 8 3 8 6.5; lL 16 3 16 6.5';
const CAL = `bR 3 5 18 15.5 2.5; aP M3 7.5A2.5 2.5 0 0 1 5.5 5H18.5A2.5 2.5 0 0 1 21 7.5V10H3Z; ${CAL_RINGS}`;
const CAL_GAP = `bP M11 20.5H5.5A2.5 2.5 0 0 1 3 18V7.5A2.5 2.5 0 0 1 5.5 5H18.5A2.5 2.5 0 0 1 21 7.5V11; aP M3 7.5A2.5 2.5 0 0 1 5.5 5H18.5A2.5 2.5 0 0 1 21 7.5V10H3Z; ${CAL_RINGS}; dR 6.5 13 2 2 .4; dR 10.5 13 2 2 .4`;
const MAIL_GAP = 'bP M11 18.5H5.5A2.5 2.5 0 0 1 3 16V8A2.5 2.5 0 0 1 5.5 5.5H18.5A2.5 2.5 0 0 1 21 8V11; kL 3.8 7.2 12 13 20.2 7.2';
const CLOUD = 'bP M7 19H17.5a4 4 0 0 0 .6-8a6 6 0 0 0-11.6-1.5A4.5 4.5 0 0 0 7 19Z';
const BATT = 'lL 21.5 10.5 21.5 13.5; bR 2.5 7 17 10 2.5';

function family(prefix, base, tags, opts = {}) {
  const out = {};
  for (const [g, word] of [['plus', 'add new'], ['minus', 'remove'], ['check', 'done ok'], ['x', 'delete close']]) {
    out[`${prefix}-${g}`] = [`${tags} ${word}`, `${base}; ${BADGE}; ${GLYPH[g]}`, { nh: 1, ...opts }];
  }
  return out;
}

export const files = {
  _: { anim: 'tilt', sound: 'click' },
  file: ['document page paper', FILE],
  'file-text': ['document page lines', `${FILE}; kL 8 12.5 15.5 12.5; kL 8 16.5 13 16.5`],
  'file-code': ['source script document', `${FILE}; kL 9.8 11.5 7.8 14 9.8 16.5; kL 13.7 11.5 15.7 14 13.7 16.5`],
  'file-image': ['picture photo document', `${FILE}; kP M7.5 18L10.5 14.5L13 17L14.5 15.5L16.5 18; dC 9 11 1.2`],
  'file-music': ['audio song document', `${FILE}; kP M11 17V11.5L15 10.5V15.5; dC 10 17 1.6; dC 14 15.5 1.6`],
  'file-video': ['movie clip document', `${FILE}; kP M9.5 11.5L14.5 14.5L9.5 17.5Z`],
  'file-zip': ['archive compressed document', `${FILE}; dR 8 4.5 2 2 .4; dR 10 6.5 2 2 .4; dR 8 8.5 2 2 .4; dR 10 10.5 2 2 .4; kR 8 13.5 4 4 1`],
  files: ['documents copies stack', 'aP M9 3H15L19.5 7.5V16; bP M5 6.5A1.5 1.5 0 0 1 6.5 5H13L17 9V19.5A1.5 1.5 0 0 1 15.5 21H6.5A1.5 1.5 0 0 1 5 19.5Z; kP M13 5V9H17'],
  ...family('file', FILE_GAP, 'document'),
  folder: ['directory files', FOLDER, { nh: 1 }],
  'folder-open': ['directory browse', `${FOLDER_BACK}; bP M5.5 10H21.5A1 1 0 0 1 22.4 11.3L20 18.7A1.2 1.2 0 0 1 18.8 19.5H4.5A1.5 1.5 0 0 1 3 18Z`, { nh: 1 }],
  ...family('folder', FOLDER_GAP, 'directory'),
  archive: ['box storage package', 'aR 3 4 18 5 1.5; bP M4.5 9H19.5V18.5A2 2 0 0 1 17.5 20.5H6.5A2 2 0 0 1 4.5 18.5Z; kL 10 12.5 14 12.5', { anim: 'bounce', nh: 1 }],
  paperclip: ['attachment attach', 'lP M20 11.5L12 19.5a4.6 4.6 0 0 1-6.5-6.5L13.5 5a3 3 0 0 1 4.3 4.3L10 17.1a1.4 1.4 0 0 1-2-2L15 8', { anim: 'jiggle' }],
  book: ['read library guide', 'bP M5 4.5A1.5 1.5 0 0 1 6.5 3H19V18H6.5A1.5 1.5 0 0 0 5 19.5Z; wP M5 19.5A1.5 1.5 0 0 0 6.5 21H19V18H6.5A1.5 1.5 0 0 0 5 19.5Z; kL 9 7 15 7', { nh: 1 }],
  'book-open': ['read docs learn', 'bP M12 6.5C10 5 7 4.5 3 5V18.5C7 18 10 18.5 12 20Z; bP M12 6.5C14 5 17 4.5 21 5V18.5C17 18 14 18.5 12 20Z', { anim: 'flip', nh: 1 }],
  notebook: ['journal notes diary', 'bR 5 3 14 18 2; kL 9.5 3 9.5 21; lL 3.5 7 6.5 7; lL 3.5 12 6.5 12; lL 3.5 17 6.5 17'],
  newspaper: ['news article press', 'bR 3.5 4 17 16 2; wR 6.5 7 5 4 .8; kL 14 7.5 17.5 7.5; kL 14 10.5 17.5 10.5; kL 6.5 14 17.5 14; kL 6.5 17 14 17', { nh: 1 }],
  printer: ['print paper', 'wP M7 8V3.5H17V8; bR 3 8 18 8.5 2; wR 7 13.5 10 7 .8; dC 17.5 11 1', { anim: 'bounce', nh: 1 }],
};

export const time = {
  _: { anim: 'jiggle', sound: 'click' },
  calendar: ['date schedule month event', `${CAL}; dR 6.5 13 2 2 .4; dR 11 13 2 2 .4; dR 15.5 13 2 2 .4; dR 6.5 16.5 2 2 .4; dR 11 16.5 2 2 .4`, { nh: 1 }],
  'calendar-days': ['date schedule week', `${CAL}; kL 7 14.5 17 14.5`, { nh: 1 }],
  ...family('calendar', CAL_GAP, 'date event schedule'),
  clock: ['time hour watch', 'bC 12 12 8.5; kL 12 7.5 12 12 15 14', { anim: 'spin' }],
  alarm: ['clock wake time', 'lL 3.5 6.5 6.5 3.5; lL 17.5 3.5 20.5 6.5; bC 12 13 7.5; kL 12 9.5 12 13 14.5 14.5', { anim: 'ring', sound: 'chime' }],
  timer: ['stopwatch countdown', 'lL 10 2.5 14 2.5; lL 12 2.5 12 6; lL 18.5 6 19.8 4.7; bC 12 13.5 7.5; kL 12 13.5 12 9.5', { anim: 'jiggle' }],
  hourglass: ['time wait sand', 'lL 5.5 3 18.5 3; lL 5.5 21 18.5 21; bP M7 3H17V6.5L13 12L17 17.5V21H7V17.5L11 12L7 6.5Z; aG 9 19.5 15 19.5 12 16', { anim: 'flip', nh: 1 }],
  history: ['recent past time back', 'lP M4 12a8 8 0 1 0 2.3-5.7; lP M4 4v4h4; lL 12 8 12 12 14.5 14.5', { anim: 'spin' }],
};

export const tech = {
  _: { anim: 'bounce', sound: 'blip' },
  monitor: ['desktop screen display computer', 'lL 12 16.5 12 20.5; lL 8 20.5 16 20.5; bR 2.5 3.5 19 13 2.5'],
  laptop: ['computer notebook', 'bR 4.5 4.5 15 10.5 2; aR 2.5 15 19 3.5 1.5'],
  smartphone: ['mobile phone device', 'bR 6.5 2.5 11 19 2.5; kL 10.5 18 13.5 18'],
  tablet: ['ipad device', 'bR 4 3 16 18 2.5; dC 12 17.8 1'],
  watch: ['smartwatch wrist time', 'aP M8.5 6.5L9.5 3H14.5L15.5 6.5; aP M8.5 17.5L9.5 21H14.5L15.5 17.5; bR 6.5 6.5 11 11 3; kL 12 9.5 12 12 13.5 13.5', { nh: 1 }],
  keyboard: ['type keys input', 'bR 2.5 6 19 12 2.5; dR 5.3 8.8 2 2 .4; dR 8.7 8.8 2 2 .4; dR 12.1 8.8 2 2 .4; dR 15.5 8.8 2 2 .4; kL 8 15 16 15', { nh: 1 }],
  mouse: ['pointer click', 'bR 6.5 3 11 18 5.5; kL 12 6.5 12 9.5', { nh: 1 }],
  gamepad: ['controller game play console', 'bP M7 7H17C19.8 7 21.5 9.5 21.5 13C21.5 16 20 18 18 18C16.3 18 15.5 16 14 15.5H10C8.5 16 7.7 18 6 18C4 18 2.5 16 2.5 13C2.5 9.5 4.2 7 7 7Z; kL 7.5 10.5 7.5 13.5; kL 6 12 9 12; dC 15.5 11 1.1; dC 17.5 13 1.1', { anim: 'jiggle', nh: 1 }],
  joystick: ['arcade game controller', 'lL 12 15 12 9; aC 12 6.5 3; bR 4 15 16 5.5 2; dC 8 17.75 1', { anim: 'wave' }],
  cpu: ['chip processor hardware', 'lL 9.5 3 9.5 6; lL 14.5 3 14.5 6; lL 9.5 18 9.5 21; lL 14.5 18 14.5 21; lL 3 9.5 6 9.5; lL 3 14.5 6 14.5; lL 18 9.5 21 9.5; lL 18 14.5 21 14.5; bR 6 6 12 12 2; wR 9.5 9.5 5 5 1', { nh: 1 }],
  server: ['hosting rack backend', 'bR 3.5 3.5 17 7.5 2; bR 3.5 13 17 7.5 2; dC 7.5 7.25 1; dC 7.5 16.75 1; kL 12 7.25 16.5 7.25; kL 12 16.75 16.5 16.75', { nh: 1 }],
  database: ['storage data sql', 'bP M4.5 6V18C4.5 19.7 7.9 21 12 21S19.5 19.7 19.5 18V6; aE 12 6 7.5 3; kP M4.5 12C4.5 13.7 7.9 15 12 15S19.5 13.7 19.5 12', { nh: 1 }],
  plug: ['power electric connect', 'lL 9 3 9 7; lL 15 3 15 7; lL 12 16.5 12 21; bP M6.5 7H17.5V11A5.5 5.5 0 0 1 6.5 11Z', { anim: 'jiggle', sound: 'zap' }],
  'battery-full': ['charge power level', `${BATT}; dR 5 9.5 3 5 .6; dR 9.5 9.5 3 5 .6; dR 14 9.5 3 5 .6`, { nh: 1 }],
  'battery-half': ['charge power level', `${BATT}; dR 5 9.5 3 5 .6; dR 9.5 9.5 3 5 .6`, { nh: 1 }],
  'battery-low': ['charge power level empty', `${BATT}; dR 5 9.5 3 5 .6`, { anim: 'shake', nh: 1 }],
  'battery-charging': ['charge power plug', `${BATT}; aG 12 8.6 7.5 12.6 10.6 12.6 9.6 15.4 14.5 11.4 11.4 11.4`, { anim: 'beat', sound: 'zap', nh: 1 }],
  wifi: ['internet wireless connection network', 'lP M2.5 9a13.5 13.5 0 0 1 19 0; lP M5.5 12.5a9 9 0 0 1 13 0; lP M8.5 16a4.5 4.5 0 0 1 7 0; DC 12 19.5 1.4', { anim: 'pop' }],
  'wifi-off': ['offline disconnected network', 'lP M2.5 9a13.5 13.5 0 0 1 19 0; lP M5.5 12.5a9 9 0 0 1 13 0; lP M8.5 16a4.5 4.5 0 0 1 7 0; DC 12 19.5 1.4; lL 3 3 21 21', { anim: 'shake' }],
  signal: ['bars strength reception network', 'bR 3.5 16 3 4.5 1; bR 8 12.5 3 8 1; bR 12.5 9 3 11.5 1; bR 17 4.5 3 16 1', { anim: 'squish' }],
  cloud: ['weather storage sky', CLOUD, { anim: 'float' }],
  'cloud-upload': ['backup sync', `${CLOUD}; kL 12 16.5 12 11.5; kL 9.8 13.7 12 11.5 14.2 13.7`, { anim: 'nudge-up' }],
  'cloud-download': ['sync get', `${CLOUD}; kL 12 11 12 16; kL 9.8 13.8 12 16 14.2 13.8`, { anim: 'nudge-down' }],
  'cloud-off': ['offline disconnected', `${CLOUD}; lL 3 3 21 21`, { anim: 'shake' }],
  code: ['brackets developer html programming', 'lL 8 7 3 12 8 17; lL 16 7 21 12 16 17; lL 13.5 5 10.5 19', { anim: 'jiggle' }],
  terminal: ['console command shell cli', 'bR 2.5 4 19 16 2.5; kL 6.5 9 9.5 12 6.5 15; kL 11.5 15 16.5 15', { nh: 1 }],
  bug: ['debug insect error', 'lL 3.5 11 7 12; lL 3.5 16.5 7 15.5; lL 20.5 11 17 12; lL 20.5 16.5 17 15.5; aR 9 4 6 4.5 2; bR 7 7.5 10 12.5 5; kL 12 10 12 19', { anim: 'shake' }],
  'git-branch': ['version control fork', 'lL 6 8.4 6 15.6; lP M18 8.4C18 13 6 11 6 15.6; bC 6 18 2.4; bC 6 6 2.4; aC 18 6 2.4', { nh: 1 }],
  'git-commit': ['version control node', 'lL 2.5 12 8.5 12; lL 15.5 12 21.5 12; bC 12 12 3.5', { nh: 1 }],
  'git-merge': ['version control join', 'lL 6 8.4 6 15.6; lP M6 8.4C6 13 10 15 15.6 15; bC 6 6 2.4; bC 6 18 2.4; aC 18 15 2.4', { nh: 1 }],
  globe: ['world earth internet language web', 'bC 12 12 8.5; kE 12 12 3.5 8.5; kL 3.5 12 20.5 12', { anim: 'spin' }],
  rss: ['feed subscribe blog', 'lP M5 11a8 8 0 0 1 8 8; lP M5 5a14 14 0 0 1 14 14; DC 5.8 18.2 1.6', { anim: 'pop' }],
  'qr-code': ['scan barcode', 'bR 3.5 3.5 7 7 1.5; bR 13.5 3.5 7 7 1.5; bR 3.5 13.5 7 7 1.5; dR 6 6 2 2 .3; dR 16 6 2 2 .3; dR 6 16 2 2 .3; DR 13.5 13.5 3 3 .5; DR 17.5 17.5 3 3 .5; DR 13.5 18 2.5 2.5 .5; DR 18 13.5 2.5 2.5 .5', { anim: 'pop', nh: 1 }],
  bluetooth: ['wireless connect pair', 'lP M7 7.5L17 16.5L12 21V3L17 7.5L7 16.5', { anim: 'pop' }],
};

export const shop = {
  _: { anim: 'bounce', sound: 'coin' },
  'shopping-cart': ['buy checkout basket store', 'lP M2.5 3.5H5L7.5 15.5H18.5; bP M6 6.5H20.5L18.8 13H7.3Z; bC 9 19 1.7; bC 17 19 1.7', { anim: 'nudge-right', nh: 1 }],
  'shopping-bag': ['buy purchase store', 'lP M9 10V7a3 3 0 0 1 6 0V10; bP M5 8H19L18 20A1.5 1.5 0 0 1 16.5 21.3H7.5A1.5 1.5 0 0 1 6 20Z', { nh: 1 }],
  'credit-card': ['payment bank card pay', 'bR 2.5 5 19 14 2.5; aR 2.5 8.5 19 3 0; kL 6 15.5 9.5 15.5', { anim: 'flip', nh: 1 }],
  wallet: ['money payment purse', 'lP M5 6L15 3.5L16.5 6; bP M4.5 6H18.5A2 2 0 0 1 20.5 8V18A2 2 0 0 1 18.5 20H5.5A2 2 0 0 1 3.5 18V7A1 1 0 0 1 4.5 6Z; aR 14 10.5 7.5 5.5 1.5; dC 16.8 13.25 1', { nh: 1 }],
  coin: ['money gold token currency points', 'bR 4 4 16 16 4.5; kL 12 8.5 12 15.5', { anim: 'flip' }],
  coins: ['money stack savings', 'bR 3.5 16 15 4.5 1.8; aR 5.5 11.5 15 4.5 1.8; bR 4.5 7 15 4.5 1.8', { nh: 1 }],
  gem: ['diamond jewel premium', 'bG 7 4 17 4 21 9.5 12 20.5 3 9.5; kL 3.5 9.5 20.5 9.5; kP M9 9.5L12 20L15 9.5', { anim: 'spin', sound: 'chime', nh: 1 }],
  gift: ['present box reward birthday', 'aP M12 7C9.5 7 7 6 7.5 4.5C8 3 10.5 3.5 12 7Z; aP M12 7C14.5 7 17 6 16.5 4.5C16 3 13.5 3.5 12 7Z; bR 4 10 16 10.5 1.5; aR 3 7 18 3.5 1.2; sR 10.5 7 3 13.5 .5', { anim: 'jiggle', sound: 'chime', nh: 1 }],
  receipt: ['bill invoice payment', 'bP M5.5 3H18.5V21L16.3 19.5L14.2 21L12 19.5L9.8 21L7.7 19.5L5.5 21Z; kL 8.5 7.5 15.5 7.5; kL 8.5 11 15.5 11; kL 8.5 14.5 12.5 14.5', { nh: 1 }],
  store: ['shop market building', 'bR 4.5 10 15 10.5 1.2; wR 10 14 4 6.5 .8; aR 3 4 18 6 1.5; kL 9 4 8.5 10; kL 15 4 15.5 10', { nh: 1 }],
  percent: ['discount sale off', 'lL 19 5 5 19; bR 4.5 4.5 5 5 1.5; aR 14.5 14.5 5 5 1.5', { anim: 'spin', nh: 1 }],
  dollar: ['money usd price', 'lP M16.5 7.5C16 6 14.5 5 12 5C9.3 5 7.5 6.3 7.5 8.5C7.5 13 16.5 11 16.5 15.5C16.5 17.7 14.7 19 12 19C9.5 19 8 18 7.5 16.5; lL 12 3 12 21', { anim: 'flip' }],
  peso: ['money php philippines price', 'lP M8.5 20V4.5H13a4.5 4.5 0 0 1 0 9H8.5; lL 5.5 7.5 18.5 7.5; lL 5.5 10.5 18.5 10.5', { anim: 'flip' }],
  euro: ['money eur price', 'lP M17.5 6.5A7 7 0 1 0 17.5 17.5; lL 4.5 10.5 13 10.5; lL 4.5 14 13 14', { anim: 'flip' }],
  bank: ['finance building money', 'aG 12 3 21 8 3 8; lL 6 10.5 6 16.5; lL 10 10.5 10 16.5; lL 14 10.5 14 16.5; lL 18 10.5 18 16.5; bR 3 17.5 18 3 1', { nh: 1 }],
  'piggy-bank': ['savings money save', 'lP M5 11H3.5; aG 9 6.4 10 3.5 12.5 6; bP M5 11C5 7.5 8 6 11.5 6H14C17.5 6 20 8.5 20 12C20 14 19 15.5 17.5 16.5V19.5H14.5V17.5H10V19.5H7V16C5.8 15 5 13.2 5 11Z; kL 11 9 14.5 9; dC 16.5 10.5 1', { nh: 1 }],
  'chart-bar': ['graph analytics stats', 'bR 4 12 4 8 1; aR 10 5 4 15 1; sR 16 9 4 11 1', { anim: 'squish', nh: 1 }],
  'chart-line': ['graph analytics trend', 'lP M3.5 3.5V20.5H20.5; lL 7 15 11 10.5 14 13.5 20 7', { anim: 'pop' }],
  'chart-pie': ['graph analytics share', 'bP M11 4A8.5 8.5 0 1 0 20 13H11Z; aP M14 3A7.5 7.5 0 0 1 21 10H14Z', { anim: 'spin', nh: 1 }],
  'trending-up': ['growth increase stocks', 'lL 3 17 9 11 13 15 21 7; lL 15 7 21 7 21 13', { anim: 'nudge-up' }],
  'trending-down': ['decrease loss stocks', 'lL 3 7 9 13 13 9 21 17; lL 15 17 21 17 21 11', { anim: 'nudge-down' }],
  briefcase: ['work job business bag', 'lP M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4H13.5A1.5 1.5 0 0 1 15 5.5V7.5; bR 3 7.5 18 12.5 2.5; kL 3 12.5 21 12.5; aR 10.5 11 3 3 .8'],
  calculator: ['math numbers accounting', 'bR 5 3 14 18 2.5; wR 7.5 5.5 9 4 1; dR 8 12 2 2 .4; dR 11 12 2 2 .4; dR 14 12 2 2 .4; dR 8 15 2 2 .4; dR 11 15 2 2 .4; dR 14 15 2 2 .4; dR 8 18 2 1.6 .4; dR 11 18 2 1.6 .4', { nh: 1 }],
};

export const mailFamily = family('mail', MAIL_GAP, 'email envelope');
export const userGap = 'bR 6 3 8 8 2.5; aP M11 20.5H3V17.5A4 4 0 0 1 7 13.5H14';
