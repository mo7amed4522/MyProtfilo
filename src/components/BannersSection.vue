<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { banners } from "@/data/portfolio";

const AUTOPLAY_MS = 5600;

const index = ref(0);
const hovering = ref(false);
const tabHidden = ref(false);
const userPaused = ref(false);
const reducedMotion = ref(false);
const progressKey = ref(0);

let timer: number | undefined;

const total = banners.length;
const positionLabel = computed(() => String(index.value + 1).padStart(2, "0"));
const totalLabel = computed(() => String(total).padStart(2, "0"));
const paused = computed(
  () => hovering.value || tabHidden.value || userPaused.value || reducedMotion.value,
);

function stop() {
  if (timer !== undefined) {
    window.clearTimeout(timer);
    timer = undefined;
  }
}

function schedule() {
  stop();
  if (paused.value) return;
  timer = window.setTimeout(() => show(index.value + 1), AUTOPLAY_MS);
}

function show(next: number) {
  index.value = (next + total) % total;
  schedule();
}

function prev() {
  show(index.value - 1);
}

function next() {
  show(index.value + 1);
}

function select(target: number) {
  userPaused.value = false;
  show(target);
}

function toggleAutoplay() {
  userPaused.value = !userPaused.value;
}

function onVisibility() {
  tabHidden.value = document.hidden;
}

watch(paused, (isPaused) => {
  if (isPaused) {
    stop();
    return;
  }
  progressKey.value += 1;
  schedule();
});

onMounted(() => {
  reducedMotion.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("visibilitychange", onVisibility);
  schedule();
});

onBeforeUnmount(() => {
  stop();
  document.removeEventListener("visibilitychange", onVisibility);
});
</script>

<template>
  <section id="visuals" class="section">
    <div class="page">
      <header class="section-heading" data-reveal>
        <div>
          <span class="eyebrow">02 — Visual identity</span>
          <h2 class="section-title">One identity.<br />Four distinct expressions.</h2>
          <p class="prose-muted mt-5 max-w-xl">
            A personal banner collection moving from crisp daylight to deep
            navy. Explore the set at full resolution.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <p class="mr-2 font-mono text-[10px] tabular-nums tracking-[0.1em] text-muted">
            <span class="text-ink">{{ positionLabel }}</span> / {{ totalLabel }}
          </p>
          <button type="button" class="carousel-arrow" aria-label="Previous banner" @click="prev">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" class="carousel-arrow" aria-label="Next banner" @click="next">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <button
            type="button"
            class="carousel-arrow"
            :aria-label="userPaused ? 'Play banner slideshow' : 'Pause banner slideshow'"
            :aria-pressed="userPaused"
            @click="toggleAutoplay"
          >
            <svg v-if="userPaused" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5-11-6.5Z" />
            </svg>
            <svg v-else class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="7" y="5" width="3.4" height="14" rx="1" />
              <rect x="13.6" y="5" width="3.4" height="14" rx="1" />
            </svg>
          </button>
        </div>
      </header>

      <div data-reveal style="--reveal-delay: 80ms">
        <div class="showcase-frame">
          <div class="showcase-chrome" aria-hidden="true">
            <div class="showcase-chrome__dots"><span /><span /><span /></div>
            <span class="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
              profile_banner_{{ positionLabel }}.jpeg
            </span>
            <span class="hidden font-mono text-[8px] tracking-[0.1em] text-muted sm:block">
              1400 × 350
            </span>
          </div>

          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Profile banners"
            @mouseenter="hovering = true"
            @mouseleave="hovering = false"
            @focusin="hovering = true"
            @focusout="hovering = false"
            @keydown.left.prevent="prev"
            @keydown.right.prevent="next"
          >
            <div class="carousel-viewport">
              <div
                class="carousel-track"
                :style="{ transform: `translate3d(-${index * 100}%, 0, 0)` }"
              >
                <div
                  v-for="(banner, i) in banners"
                  :key="banner.label"
                  class="carousel-slide"
                  role="group"
                  aria-roledescription="slide"
                  :aria-label="`${i + 1} of ${total}`"
                  :aria-hidden="i !== index"
                >
                  <a
                    :href="banner.src"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="block"
                    :tabindex="i === index ? 0 : -1"
                    :aria-label="`Open ${banner.label} full size in a new tab`"
                  >
                    <img
                      :src="banner.src"
                      :alt="banner.alt"
                      width="1400"
                      height="350"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="banner-progress" :class="{ 'is-paused': paused }" aria-hidden="true">
            <span
              :key="`${index}-${progressKey}`"
              class="banner-progress__bar"
              :style="{ '--progress-duration': `${AUTOPLAY_MS}ms` }"
            />
          </div>
        </div>

        <div class="mt-4 grid grid-cols-4 gap-2.5 sm:gap-3">
          <button
            v-for="(banner, i) in banners"
            :key="banner.label"
            type="button"
            class="banner-thumb aspect-[4/1] w-full"
            :class="{ 'is-active': i === index }"
            :aria-label="`Show ${banner.label}`"
            :aria-current="i === index ? 'true' : undefined"
            @click="select(i)"
          >
            <img
              :src="banner.src"
              alt=""
              width="1400"
              height="350"
              loading="lazy"
              decoding="async"
              class="block h-full w-full object-cover"
            />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
