<template>
  <video
    ref="clip"
    :src="src"
    :poster="poster"
    :preload="poster ? 'none' : 'metadata'"
    loop
    muted
    playsinline
  />
</template>

<script setup>
  import { onBeforeUnmount, onMounted, ref } from 'vue';

  defineProps({
    src: { type: String, required: true },
    poster: { type: String, default: undefined },
  });

  const clip = ref(null);
  let observer = null;

  const playWhileVisible = (entries) => {
    if (!entries.at(-1).isIntersecting) return clip.value?.pause();
    // the browser may refuse to play, in battery saver for example. the poster stays
    clip.value?.play()?.catch(() => {});
  };

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    observer = new IntersectionObserver(playWhileVisible, { threshold: 0.25 });
    observer.observe(clip.value);
  });

  onBeforeUnmount(() => observer?.disconnect());
</script>
