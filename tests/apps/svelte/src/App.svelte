<script>
  import { onMount } from 'svelte';
  import { BellIcon, HomeIcon, Dice6Icon, ChumHeadIcon, Search, HeartIcon, ChunkIcon } from '@chunkicons/svelte';
  import { star } from 'chunkicons';
  onMount(() => { window.__refTag = document.getElementById('first')?.tagName; });
</script>
<main>
  <BellIcon id="first" size={48} />
  <HomeIcon variant="outline" />
  <Dice6Icon variant="duotone" color="crimson" />
  <ChumHeadIcon variant="solid" title="Chum" />
  <Search fill="#00ff00" />
  <ChunkIcon icon={star} size={32} />
  <button id="btn"><HeartIcon /> Like</button>
  <BellIcon id="tap" trigger="tap" sound={true} />
</main>
