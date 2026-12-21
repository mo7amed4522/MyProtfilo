<script setup lang="ts">
import { projects, profile } from "@/data/portfolio";
</script>

<template>
  <section id="work" class="section">
    <div class="page">
      <header class="max-w-2xl" data-reveal>
        <span class="eyebrow">01 — Selected work</span>
        <h2 class="section-title">Products that reached production.</h2>
        <p class="prose-muted mt-4 max-w-xl">
          A cut of the systems and apps I have designed and shipped — medical
          operations, hospitality, commerce and accessibility, mostly in Dart
          and Go.
        </p>
      </header>

      <div class="mt-12 grid gap-4 sm:grid-cols-2">
        <a
          v-for="(project, index) in projects"
          :key="project.name"
          :href="project.href"
          target="_blank"
          rel="noopener noreferrer"
          class="card group flex flex-col justify-between p-6"
          data-reveal
          :style="{ '--reveal-delay': `${index * 60}ms` }"
        >
          <div>
            <div class="flex items-center justify-between gap-4">
              <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {{ project.kind }}
              </span>
              <span
                class="font-mono text-[10px] tabular-nums tracking-[0.06em] text-muted"
                aria-hidden="true"
              >
                0{{ index + 1 }}
              </span>
            </div>

            <h3
              class="mt-5 flex items-center gap-2 text-[1.28rem] font-medium leading-tight tracking-[-0.02em]"
            >
              {{ project.name }}
              <svg
                class="card-arrow h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </h3>

            <p class="mt-3 max-w-[42ch] text-[14px] leading-[1.7] text-muted">
              {{ project.description }}
            </p>
          </div>

          <ul class="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
            <li v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</li>
          </ul>
        </a>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-between gap-4" data-reveal>
        <p class="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
          {{ projects.length }} repositories
        </p>
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-[13.5px] font-medium transition-colors hover:text-accent"
        >
          Every repository on GitHub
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
