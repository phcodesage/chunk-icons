<script>
  // Renders any Chunk Icon. Usually you import a named icon instead:
  //   import { BellIcon } from '@chunkicons/svelte'
  import { onMount, onDestroy } from 'svelte';
  import { buildSvg, injectStyles, attach, styleToString } from 'chunkicons/core';

  export let icon;
  export let size = 24;
  export let variant = 'chunky';
  export let strokeWidth = 2;
  export let color = undefined;
  export let fill = undefined;
  export let accent = undefined;
  export let second = undefined;
  export let title = undefined;
  export let animated = true;
  export let animation = undefined;
  export let trigger = undefined;
  export let sound = undefined;
  let klass = '';
  export { klass as class };

  let el;
  let off = null;
  const str = (a) => (a.style && typeof a.style === 'object' ? { ...a, style: styleToString(a.style) } : a);
  $: built = buildSvg(icon, { size, variant, strokeWidth, color, fill, accent, second, title, animated, animation, trigger, class: klass || undefined });

  function wire() {
    if (off) off();
    off = null;
    if (!animated || !el) return;
    injectStyles();
    off = attach(el, { sound, iconSound: icon.sound });
  }
  let mounted = false;
  onMount(() => { mounted = true; wire(); });
  $: if (mounted) { icon, animated, sound; wire(); }
  onDestroy(() => off && off());
</script>

<svg bind:this={el} {...str(built.attrs)} {...$$restProps}>
  {#if title}<title>{title}</title>{/if}
  <g class={animated ? 'cc-g' : undefined}>
    {#each built.nodes as [tag, a]}
      <svelte:element this={tag} xmlns="http://www.w3.org/2000/svg" {...str(a)} />
    {/each}
  </g>
</svg>
