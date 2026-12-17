import { arrows, ui, chat, media } from './defs-a.mjs';
import { files, time, tech, shop, mailFamily } from './defs-b.mjs';
import { weather, people, travel, objects, food, chums } from './defs-c.mjs';
import { arrowsMore, uiMore, chatMore, mediaMore, filesMore, timeMore, techMore, shopMore } from './defs-d.mjs';
import { editor, charts, layout, shapes, math, security, maps, buildings } from './defs-e.mjs';
import { nature, health, sports, education, home, social, weatherMore, peopleMore, travelMore, objectsMore, foodMore, chumsMore } from './defs-f.mjs';

export const categories = {
  arrows: { ...arrows, ...arrowsMore },
  interface: { ...ui, ...uiMore },
  communication: { ...chat, ...mailFamily, ...chatMore },
  media: { ...media, ...mediaMore },
  files: { ...files, ...filesMore },
  time: { ...time, ...timeMore },
  devices: { ...tech, ...techMore },
  commerce: { ...shop, ...shopMore },
  editor,
  charts,
  layout,
  shapes,
  math,
  security,
  maps,
  buildings,
  weather: { ...weather, ...weatherMore },
  nature,
  people: { ...people, ...peopleMore },
  social,
  health,
  sports,
  education,
  home,
  travel: { ...travel, ...travelMore },
  objects: { ...objects, ...objectsMore },
  food: { ...food, ...foodMore },
  'chunk-chums': { ...chums, ...chumsMore },
};
