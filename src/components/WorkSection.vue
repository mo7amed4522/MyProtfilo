<script setup lang="ts">
import { projects, profile } from "@/data/portfolio";
</script>

<template>
  <section id="work" class="section">
    <div class="page">
      <header class="section-heading" data-reveal>
        <div>
          <span class="eyebrow">01 — Selected work</span>
          <h2 class="section-title">Built for production.<br />Not just for presentation.</h2>
          <p class="prose-muted mt-5 max-w-xl">
            Systems and products across healthcare, hospitality, commerce and
            accessibility — designed, shipped and maintained in the real world.
          </p>
        </div>
        <span class="section-index">01 / 06 · Case studies</span>
      </header>

      <div class="work-grid">
        <a
          v-for="(project, index) in projects"
          :key="project.name"
          :href="project.href"
          target="_blank"
          rel="noopener noreferrer"
          class="project-card group"
          :class="{ 'project-card--featured': project.highlight }"
          data-reveal
          :style="{ '--reveal-delay': `${(index % 2) * 80}ms` }"
        >
          <div>
            <div class="project-card__top">
              <span class="mono-label">{{ project.kind }}</span>
              <span class="project-card__number">/{{ String(index + 1).padStart(2, "0") }}</span>
            </div>
            <h3 class="project-card__title">{{ project.name }}</h3>
            <p class="project-card__description">{{ project.description }}</p>
          </div>

          <div class="project-card__bottom">
            <ul class="flex flex-wrap gap-1.5" aria-label="Technologies">
              <li v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</li>
            </ul>
            <span class="project-card__arrow" aria-hidden="true">
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </div>
        </a>
      </div>

      <div class="mt-9 flex flex-wrap items-center justify-between gap-4" data-reveal>
        <p class="mono-label">{{ projects.length }} selected repositories</p>
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-[13px] font-semibold text-muted transition-colors hover:text-accent"
        >
          Explore GitHub
          <svg
            class="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>
