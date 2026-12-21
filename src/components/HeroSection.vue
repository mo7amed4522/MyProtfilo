<script setup lang="ts">
import { metrics, portrait, profile, roles } from "@/data/portfolio";
import { useTypewriter } from "@/composables/useTypewriter";

const currentRole = roles[0];

const { text: typedRole } = useTypewriter(
  ["backend architecture", "Flutter products", "Odoo integrations", "cloud infrastructure"],
  { typeSpeed: 48, deleteSpeed: 22, holdTime: 1900, startDelay: 1300 },
);

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function onPointerMove(event: PointerEvent) {
  if (
    event.pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const hero = event.currentTarget as HTMLElement;
  const bounds = hero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;

  hero.style.setProperty("--spot-x", `${x * 100}%`);
  hero.style.setProperty("--spot-y", `${y * 100}%`);
  hero.style.setProperty("--tilt-y", `${(x - 0.5) * 3.2}deg`);
  hero.style.setProperty("--tilt-x", `${(0.5 - y) * 2.4}deg`);
}

function onPointerLeave(event: PointerEvent) {
  const hero = event.currentTarget as HTMLElement;
  hero.style.setProperty("--spot-x", "68%");
  hero.style.setProperty("--spot-y", "34%");
  hero.style.setProperty("--tilt-x", "0deg");
  hero.style.setProperty("--tilt-y", "0deg");
}
</script>

<template>
  <section
    id="top"
    class="hero"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <div class="hero-backdrop" aria-hidden="true">
      <span class="hero-backdrop__glow" />
      <span class="hero-backdrop__line" />
    </div>

    <div class="page hero-layout">
      <div class="hero-main">
        <div class="hero-copy">
          <p class="hero-kicker hero-enter" style="--enter-delay: 60ms">
            <span class="status-dot" aria-hidden="true" />
            {{ profile.availability }}
          </p>

          <p class="hero-name hero-enter" style="--enter-delay: 120ms">
            <strong>Khaled Mohamed</strong>
            <span class="mx-2 text-[var(--line-strong)]" aria-hidden="true">/</span>
            Senior Software Engineer
          </p>

          <h1 class="hero-title">
            <span class="hero-line">
              <span class="hero-line__inner" style="--enter-delay: 160ms">
                Backend systems.
              </span>
            </span>
            <span class="hero-line">
              <span class="hero-line__inner" style="--enter-delay: 240ms">
                Mobile products.
              </span>
            </span>
            <span class="hero-line">
              <span
                class="hero-line__inner hero-title-accent"
                style="--enter-delay: 320ms"
              >
                Built to scale.
              </span>
            </span>
          </h1>

          <p class="hero-description hero-enter" style="--enter-delay: 420ms">
            I’m Khaled, a Dubai-based engineer taking products from architecture
            to production — Go and Node.js services, Flutter apps on both stores,
            and integrations that extend the systems a business already runs on.
          </p>

          <p class="hero-typing hero-enter" style="--enter-delay: 480ms">
            <span class="hero-typing__prompt" aria-hidden="true">&gt;</span>
            <span class="text-muted">Currently focused on&nbsp;</span>
            <span class="type-target" aria-hidden="true">{{ typedRole }}</span>
            <span class="caret" aria-hidden="true" />
            <span class="sr-only">Backend architecture, Flutter products, Odoo integrations and cloud infrastructure.</span>
          </p>

          <div class="hero-actions hero-enter" style="--enter-delay: 540ms">
            <button type="button" class="btn btn-primary" @click="scrollTo('work')">
              Explore selected work
              <svg
                class="arrow h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </button>
            <a :href="profile.cv" download class="btn btn-ghost">
              <svg
                class="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
              </svg>
              Download résumé
            </a>
          </div>
        </div>

        <div class="hero-visual hero-enter" style="--enter-delay: 300ms">
          <div class="portrait-stage">
            <div class="portrait-card">
              <img
                :src="portrait.src"
                :alt="portrait.alt"
                :width="portrait.width"
                :height="portrait.height"
                class="portrait-card__img"
                fetchpriority="high"
                decoding="async"
              />
              <div class="portrait-card__top" aria-hidden="true">
                <span>Portfolio / 2026</span>
                <span>01 — KM</span>
              </div>
              <div class="portrait-card__caption">
                <strong>Khaled Mohamed</strong>
                <span>Dubai, United Arab Emirates</span>
              </div>
            </div>

            <div class="role-float">
              <div class="role-float__top">
                <span class="mono-label">Currently</span>
                <span class="status-dot" aria-hidden="true" />
              </div>
              <strong>{{ currentRole.role }}</strong>
              <a
                :href="currentRole.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ currentRole.company }} · {{ currentRole.period }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-bottom hero-enter" style="--enter-delay: 680ms">
        <dl class="hero-stats">
          <div v-for="metric in metrics" :key="metric.label">
            <dd class="hero-stat__value">{{ metric.value }}</dd>
            <dt class="hero-stat__label">{{ metric.label }}</dt>
          </div>
        </dl>

        <button type="button" class="scroll-cue" @click="scrollTo('work')">
          <span>Scroll to explore</span>
          <span class="scroll-cue__track" aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
</template>
