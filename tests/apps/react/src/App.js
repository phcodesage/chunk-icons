import { createElement as h, useRef, useEffect } from 'react';
import { BellIcon, HomeIcon, Dice6Icon, ChumHeadIcon, Search, HeartIcon, ChunkIcon } from '@chunkicons/react';
import { star } from 'chunkicons';
export default function App() {
  const r = useRef(null);
  useEffect(() => { window.__refTag = r.current && r.current.tagName; }, []);
  return h('main', null,
    h(BellIcon, { id: 'first', size: 48, ref: r }),
    h(HomeIcon, { variant: 'outline' }),
    h(Dice6Icon, { variant: 'duotone', color: 'crimson' }),
    h(ChumHeadIcon, { variant: 'solid', title: 'Chum' }),
    h(Search, { fill: '#00ff00' }),
    h(ChunkIcon, { icon: star, size: 32 }),
    h('button', { id: 'btn' }, h(HeartIcon, null), ' Like'),
    h(BellIcon, { id: 'tap', trigger: 'tap', sound: true }),
  );
}
