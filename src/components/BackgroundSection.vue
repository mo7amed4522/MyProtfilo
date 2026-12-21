<script setup lang="ts">
import { education, languages, profile } from "@/data/portfolio";
</script>

<template>
  <section id="background" class="section">
    <div class="page">
      <header class="max-w-2xl" data-reveal>
        <span class="eyebrow">04 — Background</span>
        <h2 class="section-title">Where it started.</h2>
      </header>

      <div class="mt-12 grid gap-12 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:gap-16">
        <div data-reveal>
          <p class="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            Education
          </p>
          <h3 class="mt-3 text-[1.15rem] font-medium tracking-[-0.015em]">
            {{ education.degree }}
          </h3>
          <p class="mt-1 text-[14px] text-muted">{{ education.school }}</p>
          <p class="mt-1 font-mono text-[11px] tracking-[0.04em] text-muted">
            {{ education.period }}
          </p>
          <p class="mt-5 max-w-[52ch] text-[14px] leading-[1.75] text-muted">
            {{ education.notes }}
          </p>

          <div class="mt-10 border-t border-line pt-6">
            <p class="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              How I work
            </p>
            <ul class="mt-4 grid gap-4 sm:grid-cols-2">
              <li class="text-[14px] leading-[1.65]">
                <span class="block font-medium">Own the whole path</span>
                <span class="text-muted">Schema, API, client, deploy, on-call.</span>
              </li>
              <li class="text-[14px] leading-[1.65]">
                <span class="block font-medium">Make it observable</span>
                <span class="text-muted">Logs and metrics before the next feature.</span>
              </li>
              <li class="text-[14px] leading-[1.65]">
                <span class="block font-medium">Keep boundaries clean</span>
                <span class="text-muted">Contracts first, then implementations.</span>
              </li>
              <li class="text-[14px] leading-[1.65]">
                <span class="block font-medium">Ship in small steps</span>
                <span class="text-muted">Short reviews, tested paths, no big bangs.</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="space-y-8" data-reveal style="--reveal-delay: 100ms">
          <div class="border-t border-line pt-5">
            <p class="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              Languages
            </p>
            <ul class="mt-3 space-y-2">
              <li
                v-for="language in languages"
                :key="language.name"
                class="flex items-baseline justify-between gap-4 text-[14px]"
              >
                <span>{{ language.name }}</span>
                <span class="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                  {{ language.level }}
                </span>
              </li>
            </ul>
          </div>

          <div class="border-t border-line pt-5">
            <p class="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              Details
            </p>
            <ul class="mt-3 space-y-2 text-[14px]">
              <li class="flex items-baseline justify-between gap-4">
                <span class="text-muted">Based in</span>
                <span>Dubai, UAE</span>
              </li>
              <li class="flex items-baseline justify-between gap-4">
                <span class="text-muted">Time zone</span>
                <span>GST · UTC+4</span>
              </li>
              <li class="flex items-baseline justify-between gap-4">
                <span class="text-muted">Status</span>
                <span class="text-accent">Open to roles</span>
              </li>
            </ul>
          </div>

          <div class="border-t border-line pt-5">
            <p class="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              Elsewhere
            </p>
            <ul class="mt-3 space-y-2 text-[14px]">
              <li>
                <a
                  :href="profile.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link-quiet underline-sweep"
                  >GitHub</a
                >
              </li>
              <li>
                <a
                  :href="profile.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link-quiet underline-sweep"
                  >LinkedIn</a
                >
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
