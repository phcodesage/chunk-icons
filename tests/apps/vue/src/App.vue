<script setup>
import { ref, onMounted } from 'vue';
import { BellIcon, HomeIcon, Dice6Icon, ChumHeadIcon, Search, HeartIcon, ChunkIcon } from '@chunkicons/vue';
import { star } from 'chunkicons';
const r = ref(null);
onMounted(() => { window.__refTag = r.value && r.value.$el && r.value.$el.tagName; });
</script>
<template>
  <main>
    <BellIcon id="first" :size="48" ref="r" />
    <HomeIcon variant="outline" />
    <Dice6Icon variant="duotone" color="crimson" />
    <ChumHeadIcon variant="solid" title="Chum" />
    <Search fill="#00ff00" />
    <ChunkIcon :icon="star" :size="32" />
    <button id="btn"><HeartIcon /> Like</button>
    <BellIcon id="tap" trigger="tap" :sound="true" />
  </main>
</template>
