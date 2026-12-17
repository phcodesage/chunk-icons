import { defineComponent, h, ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { buildSvg, injectStyles, attach } from 'chunkicons/core';

export const iconProps = {
  size: [Number, String],
  variant: String,
  strokeWidth: [Number, String],
  color: String,
  fill: String,
  accent: String,
  second: String,
  title: String,
  animated: { type: Boolean, default: true },
  animation: String,
  trigger: String,
  sound: { type: [Boolean, String], default: undefined },
};

/**
 * Renders any Chunk Icon. Usually you import a named icon instead:
 *   import { BellIcon } from '@chunkicons/vue'
 */
export const ChunkIcon = defineComponent({
  name: 'ChunkIcon',
  props: { icon: { type: Object, required: true }, ...iconProps },
  setup(props) {
    const el = ref(null);
    let off = null;
    const wire = () => {
      if (off) off();
      off = null;
      if (!props.animated || !el.value) return;
      injectStyles();
      off = attach(el.value, { sound: props.sound, iconSound: props.icon.sound });
    };
    onMounted(wire);
    watch(() => [props.icon, props.animated, props.sound], wire);
    onBeforeUnmount(() => off && off());
    return () => {
      const b = buildSvg(props.icon, { ...props });
      return h('svg', { ...b.attrs, ref: el }, [
        props.title ? h('title', props.title) : null,
        h('g', { class: props.animated ? 'cc-g' : undefined }, b.nodes.map(([tag, a]) => h(tag, a))),
      ]);
    };
  },
});

export default ChunkIcon;
