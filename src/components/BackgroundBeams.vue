<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { gsap } from "gsap";

const root = ref<SVGSVGElement | null>(null);
let stopAnimations: (() => void) | undefined;

const beams = [
  "M-180 920 C 110 720 210 430 470 -70",
  "M60 940 C 310 720 340 430 570 -80",
  "M390 940 C 650 740 630 420 790 -80",
  "M730 940 C 930 730 1020 460 1040 -80",
  "M1040 940 C 1170 720 1250 440 1500 70",
];

onMounted(() => {
  const svg = root.value;
  if (!svg) return;

  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    svg.querySelectorAll<SVGPathElement>(".ambient-beams__trail").forEach((path, index) => {
      const length = path.getTotalLength();
      const dashLength = Math.min(150, length * 0.22);
      const loopLength = length + dashLength;

      gsap.set(path, {
        strokeDasharray: `${dashLength} ${length}`,
        strokeDashoffset: 0,
      });
      gsap.to(path, {
        strokeDashoffset: -loopLength,
        duration: 7 + index * 1.1,
        delay: index * 0.65,
        ease: "none",
        repeat: -1,
      });
    });
  });

  stopAnimations = () => media.revert();
});

onBeforeUnmount(() => stopAnimations?.());
</script>

<template>
  <svg
    ref="root"
    class="ambient-beams"
    viewBox="0 0 1440 900"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="ambient-beam-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0" />
        <stop offset="48%" stop-color="var(--accent)" stop-opacity="0.9" />
        <stop offset="100%" stop-color="var(--secondary)" stop-opacity="0" />
      </linearGradient>
    </defs>
    <g v-for="beam in beams" :key="beam">
      <path class="ambient-beams__base" :d="beam" />
      <path
        class="ambient-beams__trail"
        :d="beam"
        stroke="url(#ambient-beam-gradient)"
      />
    </g>
  </svg>
</template>
