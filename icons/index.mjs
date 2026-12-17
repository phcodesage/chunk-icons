// All icon drawings, grouped by category.
import { arrows, ui, chat, media } from './defs-a.mjs';
import { files, time, tech, shop, mailFamily } from './defs-b.mjs';
import { weather, people, travel, objects, food, chums } from './defs-c.mjs';

export const categories = {
  arrows, interface: ui, communication: { ...chat, ...mailFamily }, media, files, time, devices: tech,
  commerce: shop, weather, people, travel, objects, food, 'chunk-chums': chums,
};
