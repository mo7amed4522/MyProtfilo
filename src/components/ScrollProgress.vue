<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

/** Hairline reading progress pinned to the very top of the viewport. */
const progress = ref(0);
let frame = 0;

function measure() {
  frame = 0;
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  progress.value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

function onScroll() {
  if (frame) return;
  frame = window.requestAnimationFrame(measure);
}

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  measure();
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (frame) window.cancelAnimationFrame(frame);
});
</script>

<template>
  <div
    class="scroll-progress"
    :style="{ transform: `scaleX(${progress})` }"
    aria-hidden="true"
  />
</template>
