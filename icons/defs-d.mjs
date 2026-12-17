// Icon drawings, part D: more icons for the first categories
// (arrows, interface, communication, media, files, time, devices, commerce).
// These objects carry no "_" defaults, so they keep their category's defaults.
import { rp, star, ngon, BADGE, GLYPH } from './helpers.mjs';

const CIRC = 'bC 12 12 9';
const SQ = 'bR 3.5 3.5 17 17 3.5';
const FAT = '12 3 20.5 11.5 15.5 11.5 15.5 20.5 8.5 20.5 8.5 11.5 3.5 11.5';
const TO_LINE = '12 6.5 18 12.5 14.5 12.5 14.5 20.5 9.5 20.5 9.5 12.5 6 12.5';
const CORNERS = 'lP M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8; lP M16 4H18.5A1.5 1.5 0 0 1 20 5.5V8; lP M20 16V18.5A1.5 1.5 0 0 1 18.5 20H16; lP M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16';
const HEART = 'bP M12 20C5 15.5 3 12.5 3 9.2A4.6 4.6 0 0 1 12 7.2A4.6 4.6 0 0 1 21 9.2C21 12.5 19 15.5 12 20Z';
const BELL = 'lL 12 3 12 4.5; aR 10 18.4 4 2.8 1.4; bP M5 17.5H19L17.5 15.5V10.5A5.5 5.5 0 0 0 6.5 10.5V15.5Z';
const MSG = 'bP M5.5 4H18.5A2.5 2.5 0 0 1 21 6.5V14.5A2.5 2.5 0 0 1 18.5 17H11L6.5 20.5V17H5.5A2.5 2.5 0 0 1 3 14.5V6.5A2.5 2.5 0 0 1 5.5 4Z';
const PHONE = 'bP M6 3.5H9L10.5 8L8.5 9.5C9.5 11.8 12.2 14.5 14.5 15.5L16 13.5L20.5 15V18A2.5 2.5 0 0 1 18 20.5C10.5 20 4 13.5 3.5 6A2.5 2.5 0 0 1 6 3.5Z';
const CAMERA = 'bP M4.5 7.5H7.5L9 5H15L16.5 7.5H19.5A1.5 1.5 0 0 1 21 9V18A1.5 1.5 0 0 1 19.5 19.5H4.5A1.5 1.5 0 0 1 3 18V9A1.5 1.5 0 0 1 4.5 7.5Z; sC 12 13 3.6';
const FILE = 'bP M6.5 3H14L19 8V19A2 2 0 0 1 17 21H6.5A2 2 0 0 1 4.5 19V5A2 2 0 0 1 6.5 3Z; aP M14 3V8H19Z';
const FILE_GAP = 'bP M11 21H6.5A2 2 0 0 1 4.5 19V5A2 2 0 0 1 6.5 3H14L19 8V11; aP M14 3V8H19Z';
const FOLDER_BACK = 'aP M3 6.5A2 2 0 0 1 5 4.5H9.5L11.5 7H19A2 2 0 0 1 21 9V17.5A2 2 0 0 1 19 19.5H5A2 2 0 0 1 3 17.5Z';
const FOLDER = `${FOLDER_BACK}; bP M3 10H21V17.5A2 2 0 0 1 19 19.5H5A2 2 0 0 1 3 17.5Z`;
const FOLDER_GAP = 'aP M11 19.5H5A2 2 0 0 1 3 17.5V6.5A2 2 0 0 1 5 4.5H9.5L11.5 7H19A2 2 0 0 1 21 9V11; bP M11 19.5H5A2 2 0 0 1 3 17.5V10H21V11';
const CAL = 'bR 3 5 18 15.5 2.5; aP M3 7.5A2.5 2.5 0 0 1 5.5 5H18.5A2.5 2.5 0 0 1 21 7.5V10H3Z; lL 8 3 8 6.5; lL 16 3 16 6.5';
const CLIP = 'bR 5 4.5 14 16.5 2.5; aR 8.5 3 7 3.5 1.2';
const SMALL_LOCK = 'lP M14.5 15V13.8a2.2 2.2 0 0 1 4.4 0V15; aR 12.5 15 8.5 6 1.5; dC 16.75 18 1';
const SMALL_SEARCH = 'lL 18 18 20.5 20.5; aC 15.5 15.5 3.3';

export const arrowsMore = {
  'arrow-fat-up': ['big bold upload', `bG ${FAT}`, { anim: 'nudge-up' }],
  'arrow-fat-down': ['big bold download', `bG ${rp(FAT, 180)}`, { anim: 'nudge-down' }],
  'arrow-fat-left': ['big bold back', `bG ${rp(FAT, -90)}`, { anim: 'nudge-left' }],
  'arrow-fat-right': ['big bold next', `bG ${rp(FAT, 90)}`],
  'arrow-up-to-line': ['top first scroll up', `lL 5 3.5 19 3.5; bG ${TO_LINE}`, { anim: 'nudge-up' }],
  'arrow-down-to-line': ['bottom last download', `lL 5 20.5 19 20.5; bG ${rp(TO_LINE, 180)}`, { anim: 'nudge-down' }],
  'arrow-left-to-line': ['start first', `lL 3.5 5 3.5 19; bG ${rp(TO_LINE, -90)}`, { anim: 'nudge-left' }],
  'arrow-right-to-line': ['end last', `lL 20.5 5 20.5 19; bG ${rp(TO_LINE, 90)}`],
  'circle-arrow-up': ['upload top round', `${CIRC}; kL 12 16.5 12 7.8; kL 8.5 11 12 7.5 15.5 11`, { anim: 'nudge-up' }],
  'circle-arrow-down': ['download bottom round', `${CIRC}; kL 12 7.5 12 16.2; kL 8.5 13 12 16.5 15.5 13`, { anim: 'nudge-down' }],
  'circle-arrow-left': ['back previous round', `${CIRC}; kL 16.5 12 7.8 12; kL 11 8.5 7.5 12 11 15.5`, { anim: 'nudge-left' }],
  'circle-arrow-right': ['next forward round', `${CIRC}; kL 7.5 12 16.2 12; kL 13 8.5 16.5 12 13 15.5`],
  'circle-chevron-up': ['collapse round caret', `${CIRC}; kL 8 13.8 12 9.8 16 13.8`, { anim: 'nudge-up' }],
  'circle-chevron-down': ['expand round caret', `${CIRC}; kL 8 10.2 12 14.2 16 10.2`, { anim: 'nudge-down' }],
  'circle-chevron-left': ['back round caret', `${CIRC}; kL 13.8 8 9.8 12 13.8 16`, { anim: 'nudge-left' }],
  'circle-chevron-right': ['next round caret', `${CIRC}; kL 10.2 8 14.2 12 10.2 16`],
  'chevrons-up-down': ['select dropdown expand', 'lL 7.5 9 12 4.5 16.5 9; lL 7.5 15 12 19.5 16.5 15', { anim: 'squish' }],
  'arrows-horizontal': ['left right width resize', 'lL 4 12 20 12; lL 7.5 8.5 4 12 7.5 15.5; lL 16.5 8.5 20 12 16.5 15.5', { anim: 'shake' }],
  'arrows-vertical': ['up down height resize', 'lL 12 4 12 20; lL 8.5 7.5 12 4 15.5 7.5; lL 8.5 16.5 12 20 15.5 16.5', { anim: 'bounce' }],
  expand: ['enlarge grow diagonal', 'lL 14 10 20 4; lP M15 4H20V9; lL 10 14 4 20; lP M4 15V20H9', { anim: 'pop' }],
  shrink: ['reduce smaller diagonal', 'lL 20 4 14.5 9.5; lP M14 5V10H19; lL 4 20 9.5 14.5; lP M5 14H10V19', { anim: 'squish' }],
  'corner-up-right': ['turn redirect', 'lP M5 20V13A3 3 0 0 1 8 10H19; lL 15 6 19 10 15 14'],
  'corner-up-left': ['turn back', 'lP M19 20V13A3 3 0 0 0 16 10H5; lL 9 6 5 10 9 14', { anim: 'nudge-left' }],
  'corner-down-right': ['turn indent', 'lP M5 4V11A3 3 0 0 0 8 14H19; lL 15 10 19 14 15 18'],
  'corner-right-down': ['turn below', 'lP M4 5H11A3 3 0 0 1 14 8V19; lL 10 15 14 19 18 15', { anim: 'nudge-down' }],
  'corner-right-up': ['turn above', 'lP M4 19H11A3 3 0 0 0 14 16V5; lL 10 9 14 5 18 9', { anim: 'nudge-up' }],
  split: ['fork branch diverge', 'lP M12 21V13L5.5 6.5; lP M12 13L18.5 6.5; lP M5 11V5H11; lP M13 5H19V11', { anim: 'pop' }],
  merge: ['join combine converge', 'lP M6 20.5V16.5L12 10.5V4; lP M18 20.5V16.5L12 10.5; lL 8.5 7.5 12 4 15.5 7.5', { anim: 'nudge-up' }],
  'refresh-circle': ['reload sync round', `${CIRC}; kP M7.8 12a4.2 4.2 0 0 1 7.6-2.5; kL 15.8 7 15.8 9.8 13 9.8; kP M16.2 12a4.2 4.2 0 0 1-7.6 2.5; kL 8.2 17 8.2 14.2 11 14.2`, { anim: 'spin' }],
};

export const uiMore = {
  'circle-check': ['done ok success round', `${CIRC}; kL 7.8 12.3 10.6 15 16.2 9.4`, { anim: 'bounce', sound: 'chime' }],
  'circle-x': ['close error cancel round', `${CIRC}; kL 9 9 15 15; kL 15 9 9 15`, { anim: 'shake', sound: 'thud' }],
  'circle-plus': ['add new round', `${CIRC}; kL 12 8 12 16; kL 8 12 16 12`, { anim: 'spin' }],
  'circle-minus': ['remove subtract round', `${CIRC}; kL 8 12 16 12`, { anim: 'squish' }],
  'circle-info': ['information about round', `${CIRC}; kL 12 11 12 16.5; dC 12 7.9 1.3`],
  'circle-alert': ['warning error round', `${CIRC}; kL 12 7.5 12 12.5; dC 12 16.2 1.3`, { anim: 'shake' }],
  'circle-help': ['question support faq round', `${CIRC}; kP M9.5 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.7v.4; dC 12 16.9 1.25`, { anim: 'tilt' }],
  'circle-dot': ['radio selected record', `${CIRC}; dC 12 12 3.5`],
  'square-check': ['checkbox done ticked', `${SQ}; kL 7.8 12.3 10.6 15.1 16.2 9.3`, { anim: 'bounce', sound: 'chime' }],
  'square-x': ['close checkbox cancel', `${SQ}; kL 9 9 15 15; kL 15 9 9 15`, { anim: 'shake', sound: 'thud' }],
  'square-plus': ['add new box', `${SQ}; kL 12 8 12 16; kL 8 12 16 12`, { anim: 'spin' }],
  'square-minus': ['remove indeterminate box', `${SQ}; kL 8 12 16 12`, { anim: 'squish' }],
  octagon: ['shape stop', `bG ${ngon(12, 12, 9.4, 8, -67.5)}`, { anim: 'spin' }],
  'octagon-alert': ['stop error danger', `bG ${ngon(12, 12, 9.4, 8, -67.5)}; kL 12 7.5 12 12.5; dC 12 16.2 1.3`, { anim: 'shake', sound: 'zap' }],
  checks: ['double check read seen', 'lL 2.5 12.5 6.5 16.5 14 8.5; lL 11.5 15.5 12.5 16.5 21.5 7.5', { anim: 'bounce', sound: 'chime' }],
  'heart-broken': ['heartbreak sad breakup', `${HEART}; kL 12 7.5 10.5 11 13 13.5 11.5 17.5`, { anim: 'shake', sound: 'thud' }],
  'heart-plus': ['add favorite like', 'bP M12 20C5 15.5 3 12.5 3 9.2A4.6 4.6 0 0 1 12 7.2A4.6 4.6 0 0 1 21 9.2C21 10.2 20.8 11.1 20.4 12; ' + BADGE + '; ' + GLYPH.plus, { anim: 'beat', nh: 1 }],
  pin: ['pushpin attach stick', 'lL 12 15 12 21; bP M8 3.5H16L15 9L18 12.5V15H6V12.5L9 9Z', { anim: 'bounce' }],
  'pin-off': ['unpin detach', 'lL 12 15 12 21; bP M8 3.5H16L15 9L18 12.5V15H6V12.5L9 9Z; lL 4 4 20 20', { anim: 'shake' }],
  'grip-vertical': ['drag handle reorder dots', 'dR 7.5 4.5 3 3 .8; dR 13.5 4.5 3 3 .8; dR 7.5 10.5 3 3 .8; dR 13.5 10.5 3 3 .8; dR 7.5 16.5 3 3 .8; dR 13.5 16.5 3 3 .8', { anim: 'nudge-up' }],
  'grip-horizontal': ['drag handle reorder dots', 'dR 4.5 7.5 3 3 .8; dR 10.5 7.5 3 3 .8; dR 16.5 7.5 3 3 .8; dR 4.5 13.5 3 3 .8; dR 10.5 13.5 3 3 .8; dR 16.5 13.5 3 3 .8', { anim: 'nudge-right' }],
  'bell-ring': ['notification ringing alert', `${BELL}; lP M3.5 9.5a8 8 0 0 1 2.3-5; lP M20.5 9.5a8 8 0 0 0-2.3-5`, { anim: 'ring', sound: 'chime' }],
  'bell-dot': ['notification unread badge', `${BELL}; aC 18 6 2.8`, { anim: 'ring', sound: 'chime' }],
  'magic-wand': ['magic ai auto enhance', `lL 4 20 13.5 10.5; aG ${star(16.5, 7.5, 4.5, 1.9, 4, -90)}`, { anim: 'wave', sound: 'chime' }],
  focus: ['center target frame', `${CORNERS}; bC 12 12 3.5`, { anim: 'pop' }],
  scan: ['scanner frame qr read', `${CORNERS}; lL 4 12 20 12`, { anim: 'bounce' }],
  pointer: ['cursor mouse arrow select', 'bP M5 3.5L19 11.5L13 13L10 19.5Z', { anim: 'nudge-up', sound: 'click' }],
  'cursor-click': ['click tap press select', 'bP M8.5 8.5L20 13.5L15 15L13 20Z; lL 4 4 5.8 5.8; lL 9 3 9 5.2; lL 3 9 5.2 9', { anim: 'pop', sound: 'click' }],
  'radio-button': ['option select choice', 'lC 12 12 8.5; bC 12 12 4.5', { anim: 'pop', sound: 'click' }],
  tags: ['labels categories', 'aP M7 3.5H11.5L19.5 11.5L18 13; bP M3.5 7V11.5L11 19a1.6 1.6 0 0 0 2.3 0L17 15.3a1.6 1.6 0 0 0 0-2.3L9.5 5.5H5A1.5 1.5 0 0 0 3.5 7Z; wC 7 9 1.3', { anim: 'jiggle' }],
  'external-square': ['open new tab window', 'bR 3.5 6.5 14 14 2.5; lP M14 3.5H20.5V10; lL 20.5 3.5 12 12', { anim: 'nudge-up' }],
  'loader-circle': ['loading spinner busy', 'lC 12 12 8; lP M12 4a8 8 0 0 1 8 8', { anim: 'spin' }],
  'bookmark-check': ['saved bookmarked', 'bP M6 3.5H18V20.5L12 16.5L6 20.5Z; kL 9.2 10 11.2 12 14.8 8.4', { anim: 'bounce', sound: 'chime' }],
  'flag-off': ['unflag report', 'lL 5 3.5 5 21; bP M5 4.5H18.5L16 9L18.5 13.5H5Z; lL 3.5 3.5 20.5 20.5', { anim: 'shake' }],
};

export const chatMore = {
  'phone-off': ['hang up end call mute', `${PHONE}; lL 4 4 20 20`, { anim: 'shake', sound: 'thud' }],
  'phone-incoming': ['receive call answer', `${PHONE}; lL 20 4 14.5 9.5; lL 14.5 5.5 14.5 9.5 18.5 9.5`, { anim: 'ring' }],
  'phone-outgoing': ['dial call out', `${PHONE}; lL 14.5 9.5 20 4; lL 16 4 20 4 20 8`, { anim: 'ring' }],
  'phone-missed': ['missed call', `${PHONE}; lL 15 4 19.5 8.5; lL 19.5 4 15 8.5`, { anim: 'shake' }],
  voicemail: ['message recording tape', 'lL 6.5 16 17.5 16; bC 6.5 12 4; bC 17.5 12 4'],
  'message-circle': ['chat bubble round talk', 'bP M12 3.5a8.5 8.5 0 1 1-4.2 15.9L3.5 20.5L4.6 16.2A8.5 8.5 0 0 1 12 3.5Z'],
  'message-heart': ['love chat reaction', `${MSG}; aP M12 14c-2.4-1.5-3.2-2.6-3.2-3.8a1.6 1.6 0 0 1 3.2-.5a1.6 1.6 0 0 1 3.2.5c0 1.2-.8 2.3-3.2 3.8Z; kP M12 14c-2.4-1.5-3.2-2.6-3.2-3.8a1.6 1.6 0 0 1 3.2-.5a1.6 1.6 0 0 1 3.2.5c0 1.2-.8 2.3-3.2 3.8Z`, { anim: 'beat' }],
  'message-alert': ['chat warning report', `${MSG}; kL 12 7.5 12 10.5; dC 12 13.4 1.1`, { anim: 'shake' }],
  'message-question': ['chat help ask faq', `${MSG}; kP M10 8.6a2 2 0 1 1 2.9 1.8c-.6.3-.9.7-.9 1.3; dC 12 13.8 1`, { anim: 'tilt' }],
  'message-check': ['chat sent delivered', `${MSG}; kL 8.8 10.5 11 12.7 15.2 8.5`, { sound: 'chime' }],
  'address-book': ['contacts people directory', 'bR 5 3 14 18 2.5; aR 3.5 6.5 3 2.5 .8; aR 3.5 11 3 2.5 .8; aR 3.5 15.5 3 2.5 .8; wC 12 9.5 2.5; kP M8.5 16.5a3.5 3.5 0 0 1 7 0', { anim: 'flip', nh: 1 }],
  mailbox: ['post letters inbox', 'lL 12 17 12 21; bP M7.5 6H17a4 4 0 0 1 4 4V17H3.5V10a4 4 0 0 1 4-4Z; kP M7.5 6a4 4 0 0 1 4 4V17; aR 14 3 4 4 .8', { anim: 'bounce', nh: 1 }],
  languages: ['translate language words', 'bR 3 3.5 11 9 2; aR 10 11 11 9.5 2; kL 13 18 15.5 13.5 18 18; kL 13.8 16.5 17.2 16.5; kL 5.5 6.5 11.5 6.5; kL 8.5 5.5 8.5 6.5; kP M6.5 10c2-.8 3.5-2 4-3.5', { anim: 'flip' }],
  'reply-all': ['respond everyone answer', 'lP M8 5L3 10L8 15; lP M12.5 5L7.5 10L12.5 15; lP M7.5 10H15a5.5 5.5 0 0 1 5.5 5.5V19', { anim: 'nudge-left' }],
  hash: ['hashtag channel number', 'lL 9.5 4 8 20; lL 16 4 14.5 20; lL 4.5 9 20 9; lL 4 15 19.5 15', { anim: 'tilt' }],
};

export const mediaMore = {
  'play-circle': ['start video round', `${CIRC}; wG 10 8.3 16 12 10 15.7`, { anim: 'pop' }],
  'pause-circle': ['hold video round', `${CIRC}; wR 8.6 8.3 2.4 7.4 .6; wR 13 8.3 2.4 7.4 .6`, { anim: 'squish' }],
  'stop-circle': ['end video round', `${CIRC}; wR 8.8 8.8 6.4 6.4 1.2`, { anim: 'squish' }],
  'music-note': ['song audio note', 'lL 15 4 15 16; lP M15 4L19.5 5.5V8.5L15 7; bE 11.5 16.5 3.7 3', { anim: 'bounce' }],
  playlist: ['queue songs list', 'lL 4 6 16 6; lL 4 11 13 11; lL 4 16 10 16; lP M19 17.5V7.5L21 8.5; bC 16.5 17.5 2.8'],
  podcast: ['show broadcast audio', 'lP M8.8 14.2a4.5 4.5 0 1 1 6.4 0; lP M6.7 16.3a7.5 7.5 0 1 1 10.6 0; bC 12 11 2; aR 10.5 14 3 7 1.5', { anim: 'pop' }],
  clapperboard: ['film movie director action', 'bR 3.5 10 17 10.5 2; aR 3.2 5.3 17 4.7 1.5 @rotate(-10 3.2 10)', { anim: 'squish' }],
  airplay: ['stream screen mirror', 'lP M7 17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2H19a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2H17; bG 12 13.5 16.5 20 7.5 20'],
  'audio-bars': ['equalizer sound waves levels', 'bR 3.5 10 3 4 1; bR 8 6 3 12 1; aR 12.5 3.5 3 17 1; bR 17 8 3 8 1', { anim: 'bounce' }],
  piano: ['keys keyboard music', 'wR 3 4 18 16 2; kL 7.5 13 7.5 20; kL 12 13 12 20; kL 16.5 13 16.5 20; bR 6 4 3 9 .6; bR 10.5 4 3 9 .6; bR 15 4 3 9 .6', { nh: 1 }],
  drum: ['percussion beat music', 'lL 6 3 10 7; lL 18 3 14 7; bP M4 8V16C4 17.7 7.6 19.5 12 19.5S20 17.7 20 16V8C20 9.7 16.4 11 12 11S4 9.7 4 8Z; wE 12 8 8 3', { anim: 'bounce', sound: 'thud', nh: 1 }],
  images: ['gallery photos album', 'aR 6.5 3 14.5 12.5 2; bR 3 7 14.5 13.5 2.5; kP M3.5 18.5L8 14.5L11.5 18L13 16.5L16.5 20', { anim: 'squish' }],
  'camera-off': ['no photo disabled', `${CAMERA}; lL 3.5 3.5 20.5 20.5`, { anim: 'shake', nh: 1 }],
  cassette: ['tape mixtape retro', 'bR 3 5.5 18 13 2.5; wR 6 8.5 12 5 2.5; dC 9 11 1.3; dC 15 11 1.3; kP M7 18.5L8.5 15.5H15.5L17 18.5', { anim: 'tilt' }],
  captions: ['subtitles cc transcript', 'bR 3 5 18 14 2.5; kL 6.5 12.5 10 12.5; kL 12.5 12.5 17.5 12.5; kL 6.5 15.5 14 15.5; kL 16.5 15.5 17.5 15.5'],
  eject: ['remove disc out', 'bG 12 4.5 19.5 13 4.5 13; bR 4.5 15.5 15 3.5 1.2', { anim: 'nudge-up' }],
  'mic-vocal': ['sing karaoke microphone', 'lL 4 20 10.5 13.5; bC 15 9 5.5; kL 11.2 12.8 13.5 10.5', { anim: 'tilt' }],
  vinyl: ['record album turntable', 'bC 12 12 9; aC 12 12 3.2; dC 12 12 1; kP M6.5 10a6 6 0 0 1 3.5-3.5', { anim: 'spin' }],
};

export const filesMore = {
  'file-search': ['find document lookup', `${FILE_GAP}; ${SMALL_SEARCH}`, { nh: 1 }],
  'file-lock': ['secure private document', `${FILE_GAP}; ${SMALL_LOCK}`, { nh: 1 }],
  'file-chart': ['report stats document', `${FILE}; kL 8.5 17 8.5 14; kL 11.75 17 11.75 11.5; kL 15 17 15 13`],
  'file-spreadsheet': ['sheet table csv excel document', `${FILE}; kR 7.5 11 8.5 7 .6; kL 7.5 14.5 16 14.5; kL 11.75 11 11.75 18`],
  'file-warning': ['error alert document', `${FILE}; kL 11.75 11 11.75 14.5; dC 11.75 17.3 1.1`, { anim: 'shake' }],
  'file-up': ['upload export document', `${FILE}; kL 11.75 18 11.75 11.5; kL 9 14.2 11.75 11.4 14.5 14.2`, { anim: 'nudge-up' }],
  'file-down': ['download import document', `${FILE}; kL 11.75 11 11.75 17.5; kL 9 14.8 11.75 17.6 14.5 14.8`, { anim: 'nudge-down' }],
  'folder-lock': ['secure private directory', `${FOLDER_GAP}; ${SMALL_LOCK}`, { nh: 1 }],
  'folder-search': ['find directory lookup', `${FOLDER_GAP}; ${SMALL_SEARCH}`, { nh: 1 }],
  'folder-up': ['upload directory', `${FOLDER}; kL 12 17.5 12 12.5; kL 9.5 15 12 12.5 14.5 15`, { anim: 'nudge-up', nh: 1 }],
  'folder-down': ['download directory', `${FOLDER}; kL 12 12.5 12 17.5; kL 9.5 15 12 17.5 14.5 15`, { anim: 'nudge-down', nh: 1 }],
  'folder-tree': ['hierarchy structure directory', 'bR 3 3 7 5 1.2; aR 14 9.5 7 5 1.2; aR 14 16 7 5 1.2; lP M6.5 8V18.5H14; lL 6.5 12 14 12'],
  'sticky-note': ['memo note post-it', 'bP M4 4H20V14.5L14.5 20H4Z; aP M14.5 20V14.5H20Z; kL 7.5 8.5 16.5 8.5; kL 7.5 12 13 12'],
  'clipboard-check': ['task done list', `${CLIP}; kL 8.8 13.3 11 15.5 15.2 11.2`, { sound: 'chime' }],
  'clipboard-list': ['checklist tasks todo', `${CLIP}; dR 8 10 2 2 .4; kL 11.5 11 16 11; dR 8 14.5 2 2 .4; kL 11.5 15.5 16 15.5`],
  books: ['library shelf reading', 'bR 4 4 4 16.5 1; aR 9 4 4 16.5 1; sR 14 5.5 4 15 1 @rotate(-12 16 20.5)'],
  scroll: ['document parchment story', 'bR 6 3.5 13 15 2; aR 4 15 12 5.5 2.75; kL 9 8 16 8; kL 9 11.5 14 11.5', { anim: 'flip' }],
  'book-bookmark': ['read saved chapter', 'bP M5 4.5A1.5 1.5 0 0 1 6.5 3H19V18H6.5A1.5 1.5 0 0 0 5 19.5Z; wP M5 19.5A1.5 1.5 0 0 0 6.5 21H19V18H6.5A1.5 1.5 0 0 0 5 19.5Z; aP M10 3H14V10L12 8.5L10 10Z', { nh: 1 }],
};

export const timeMore = {
  stopwatch: ['timer lap sport', 'aR 10 2.5 4 2.5 1; lL 18 6 19.5 4.5; bC 12 13.5 7.5; kL 12 13.5 15 10.5', { anim: 'jiggle' }],
  'calendar-star': ['event favorite special', `${CAL}; aG ${star(12, 15.3, 3.6, 1.6)}; kG ${star(12, 15.3, 3.6, 1.6)}`, { nh: 1 }],
  'calendar-heart': ['date love anniversary', `${CAL}; aP M12 18c-2.4-1.5-3.2-2.6-3.2-3.8a1.6 1.6 0 0 1 3.2-.5a1.6 1.6 0 0 1 3.2.5c0 1.2-.8 2.3-3.2 3.8Z; kP M12 18c-2.4-1.5-3.2-2.6-3.2-3.8a1.6 1.6 0 0 1 3.2-.5a1.6 1.6 0 0 1 3.2.5c0 1.2-.8 2.3-3.2 3.8Z`, { anim: 'beat', nh: 1 }],
  'calendar-clock': ['schedule appointment time', 'bP M11 20.5H5.5A2.5 2.5 0 0 1 3 18V7.5A2.5 2.5 0 0 1 5.5 5H18.5A2.5 2.5 0 0 1 21 7.5V11; aP M3 7.5A2.5 2.5 0 0 1 5.5 5H18.5A2.5 2.5 0 0 1 21 7.5V10H3Z; lL 8 3 8 6.5; lL 16 3 16 6.5; ' + 'aC 17 17 4.3; kL 17 15 17 17 18.5 18', { nh: 1 }],
  'calendar-range': ['dates period booking', `${CAL}; dR 6.5 12.5 2 2 .4; kL 10.5 13.5 17.5 13.5; kL 6.5 17 13.5 17; dR 15.5 16 2 2 .4`, { nh: 1 }],
  'clock-alert': ['late overdue time', 'bC 11 12 8; kL 11 8 11 12 13.5 13.5; lL 20.5 7 20.5 13; DC 20.5 16.5 1.2', { anim: 'shake' }],
  'alarm-off': ['snooze silence alarm', 'lL 4.5 6 7 3.5; lL 19.5 6 17 3.5; bC 12 13 7.5; kL 12 9.5 12 13 14.5 14.5; lL 3.5 3.5 20.5 20.5', { anim: 'shake' }],
  'timer-reset': ['restart countdown', 'lL 10 2.5 14 2.5; lP M5 13.5a7.5 7.5 0 1 0 2.2-5.3; lL 6.5 4.5 6.5 8.5 10.5 8.5; bC 12 13.5 3', { anim: 'spin' }],
};

export const techMore = {
  'hard-drive': ['disk storage drive', 'lP M3.5 12.5L6.5 5A1.5 1.5 0 0 1 7.9 4H16.1A1.5 1.5 0 0 1 17.5 5L20.5 12.5; bR 3 12.5 18 7.5 2; dC 16.5 16.2 1.2; kL 6.5 16.2 11 16.2', { nh: 1 }],
  usb: ['stick flash drive', 'bR 6.5 9 11 12 2; aR 8.5 3.5 7 5.5 1; dR 10 5 1.5 1.5 .3; dR 12.5 5 1.5 1.5 .3'],
  webcam: ['camera video meeting', 'lL 12 17 12 20.5; lL 7.5 20.5 16.5 20.5; bC 12 10 7; sC 12 10 3; dC 12 10 1.2'],
  router: ['internet modem network', 'lL 7 12.5 7 7; lL 17 12.5 17 7; bR 3 12.5 18 7 2; dC 7 16 1.2; dC 11 16 1.2; kL 14 16 17.5 16'],
  antenna: ['signal broadcast tower', 'lL 12 9.5 12 21; lP M7.5 3.5a6 6 0 0 0 0 8; lP M16.5 3.5a6 6 0 0 1 0 8; bC 12 7.5 2', { anim: 'pop' }],
  outlet: ['socket power plug wall', 'bR 4 4 16 16 4; kL 9.5 9 9.5 12; kL 14.5 9 14.5 12; kP M10 16a2 2 0 0 1 4 0'],
  contactless: ['nfc tap pay wireless', 'lP M7 7.5a6.5 6.5 0 0 1 0 9; lP M11 5a10 10 0 0 1 0 14; lP M15 3.5a12.5 12.5 0 0 1 0 17', { anim: 'pop' }],
  command: ['cmd key shortcut mac', 'lP M9 9V6a3 3 0 1 0-3 3H18a3 3 0 1 0-3-3V18a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3Z', { anim: 'spin' }],
  'memory-stick': ['ram memory hardware', 'lL 6.5 15 6.5 18; lL 10 15 10 18; lL 14 15 14 18; lL 17.5 15 17.5 18; bR 3 6 18 9 1.5; aR 6 8.5 3 4 .5; aR 10.5 8.5 3 4 .5; aR 15 8.5 3 4 .5'],
  'git-pull-request': ['merge request code review', 'lL 6 8 6 16; lP M18 16V10a3 3 0 0 0-3-3H11; lL 13.5 4.5 11 7 13.5 9.5; bC 6 5.5 2.4; bC 6 18.5 2.4; aC 18 18.5 2.4'],
  'git-fork': ['branch copy repository', 'lP M6 8V10a2 2 0 0 0 2 2H16a2 2 0 0 0 2-2V8; lL 12 12 12 16; bC 6 5.5 2.4; bC 18 5.5 2.4; aC 12 18.5 2.4'],
  braces: ['code json object curly', 'lP M8 4H7a2 2 0 0 0-2 2V10a2 2 0 0 1-2 2a2 2 0 0 1 2 2V18a2 2 0 0 0 2 2H8; lP M16 4H17a2 2 0 0 1 2 2V10a2 2 0 0 0 2 2a2 2 0 0 0-2 2V18a2 2 0 0 1-2 2H16'],
  brackets: ['code array square', 'lP M8.5 4H5V20H8.5; lP M15.5 4H19V20H15.5'],
  blocks: ['components modules apps', 'bR 3.5 12.5 8 8 1.5; aR 12.5 12.5 8 8 1.5; bR 3.5 3.5 8 8 1.5; sR 13.5 4.5 6 6 1.2 @rotate(45 16.5 7.5)', { anim: 'bounce' }],
  workflow: ['flow process automation', 'bR 3.5 3.5 7 7 1.5; aR 13.5 13.5 7 7 1.5; lP M7 10.5V14a3 3 0 0 0 3 3H13.5'],
  network: ['sitemap hierarchy tree', 'lP M6 16V12.5H18V16; lL 12 8 12 12.5; bR 9 3 6 5 1.2; aR 3 16 6 5 1.2; aR 15 16 6 5 1.2'],
  headset: ['support call center headphones', 'lP M4 14V12a8 8 0 0 1 16 0V14; bR 3 13 4.5 6.5 1.5; bR 16.5 13 4.5 6.5 1.5; lP M18.5 19.5c0 1-1 1.5-2.5 1.5H13'],
  'sd-card': ['memory card storage', 'bP M8 3.5H17.5A1.5 1.5 0 0 1 19 5V19A1.5 1.5 0 0 1 17.5 20.5H6.5A1.5 1.5 0 0 1 5 19V6.5Z; kL 10 6.5 10 9; kL 13 6.5 13 9; kL 16 6.5 16 9'],
  'battery-empty': ['no charge dead low power', 'lL 21.5 10.5 21.5 13.5; bR 2.5 7 17 10 2.5', { nh: 1 }],
  'cloud-check': ['synced saved backup', 'bP M7 19H17.5a4 4 0 0 0 .6-8a6 6 0 0 0-11.6-1.5A4.5 4.5 0 0 0 7 19Z; kL 9.2 14.2 11.2 16.2 14.8 12.6', { anim: 'float', sound: 'chime' }],
  'wifi-low': ['weak signal internet', 'lP M8.5 15.5a5 5 0 0 1 7 0; DC 12 19 1.4'],
  satellite: ['space orbit signal', 'bR 9 9 6 6 1.2 @rotate(45 12 12); aR 3 3 6 6 1 @rotate(45 6 6); aR 15 15 6 6 1 @rotate(45 18 18); lP M16 21a5 5 0 0 0 5-5', { anim: 'float' }],
};

export const shopMore = {
  'package-box': ['box parcel delivery shipping', 'bG 12 3 20 7.2 20 16.8 12 21 4 16.8 4 7.2; aG 12 3 20 7.2 12 11.4 4 7.2; kL 12 11.4 12 21', { anim: 'bounce', sound: 'thud' }],
  truck: ['delivery shipping van', 'bR 2.5 6 12 10.5 1.5; aP M14.5 9.5H18L21 13V16.5H14.5Z; wC 7 17.5 2.2; wC 17.5 17.5 2.2', { anim: 'nudge-right', sound: 'whoosh' }],
  ticket: ['event pass admission coupon', 'bP M3 7A1.5 1.5 0 0 1 4.5 5.5H19.5A1.5 1.5 0 0 1 21 7V9.5a2.5 2.5 0 0 0 0 5V17A1.5 1.5 0 0 1 19.5 18.5H4.5A1.5 1.5 0 0 1 3 17V14.5a2.5 2.5 0 0 0 0-5Z; kL 14.5 7.5 14.5 9; kL 14.5 11.25 14.5 12.75; kL 14.5 15 14.5 16.5', { anim: 'tilt' }],
  barcode: ['scan product price', 'lL 4 5 4 19; lL 7 5 7 19; lL 10.5 5 10.5 19; lL 13 5 13 19; lL 16.5 5 16.5 19; lL 20 5 20 19'],
  basket: ['shopping groceries cart', 'lL 7.5 10 10.5 4; lL 16.5 10 13.5 4; bP M3 10H21L19 19.5A1.5 1.5 0 0 1 17.5 20.5H6.5A1.5 1.5 0 0 1 5 19.5Z; kL 9 13.5 9 17; kL 12 13.5 12 17; kL 15 13.5 15 17', { nh: 1 }],
  banknote: ['money cash bill payment', 'bR 2.5 6 19 12 2; wC 12 12 2.8; dC 6 12 1; dC 18 12 1', { anim: 'flip' }],
  pound: ['money gbp sterling currency', 'lP M16.5 7.5A3.5 3.5 0 0 0 10 9V19.5; lL 7 19.5 17.5 19.5; lL 7 13 14 13', { anim: 'flip' }],
  yen: ['money jpy currency', 'lL 6.5 4 12 12 17.5 4; lL 12 12 12 20.5; lL 7.5 13 16.5 13; lL 7.5 16.5 16.5 16.5', { anim: 'flip' }],
  rupee: ['money inr currency', 'lL 6.5 4.5 17.5 4.5; lL 6.5 9 17.5 9; lP M6.5 4.5H10a4.5 4.5 0 0 1 0 9H6.5L15 20.5', { anim: 'flip' }],
  sale: ['discount offer deal badge percent', `bG ${star(12, 12, 9.5, 7.6, 12)}; kL 9 15 15 9; dC 9.3 9.3 1.2; dC 14.7 14.7 1.2`, { anim: 'spin', sound: 'coin', nh: 1 }],
  'cart-plus': ['add to cart buy', 'lP M3 4H5.5L7.5 15H18L20 7.5H11; bC 9 19 1.8; bC 16.5 19 1.8; aR 12.5 3 8 8 2; kL 16.5 5 16.5 9; kL 14.5 7 18.5 7', { anim: 'bounce', nh: 1 }],
  'hand-coin': ['pay tip donate', 'lP M3 14.5H6l4.5 2.5H15a1.8 1.8 0 0 0 0-3.5H11; lP M15 15.5l4-2a1.8 1.8 0 0 1 2 2.8L15 20.5H5L3 19; bC 15 7 3.5; kL 15 5.5 15 8.5', { anim: 'bounce', sound: 'coin' }],
};
