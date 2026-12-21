<script setup lang="ts">
import { education, languages, profile } from "@/data/portfolio";

const principles = [
  { title: "Own the whole path", text: "Schema, API, client, deploy, on-call." },
  { title: "Make it observable", text: "Logs and metrics before the next feature." },
  { title: "Keep boundaries clean", text: "Contracts first, then implementations." },
  { title: "Ship in small steps", text: "Short reviews, tested paths, no big bangs." },
];
</script>

<template>
  <section id="background" class="section">
    <div class="page">
      <header class="section-heading" data-reveal>
        <div>
          <span class="eyebrow">05 — Background</span>
          <h2 class="section-title">Engineering with context.<br />Building with intent.</h2>
        </div>
        <span class="section-index">05 / 06 · Foundation</span>
      </header>

      <div class="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]">
        <div class="background-card" data-reveal>
          <p class="mono-label">Education</p>
          <h3 class="mt-5 max-w-lg text-[clamp(1.35rem,2.4vw,1.9rem)] font-semibold leading-[1.2] tracking-[-0.035em]">
            {{ education.degree }}
          </h3>
          <p class="mt-3 text-[13px] text-muted">{{ education.school }}</p>
          <p class="mt-2 font-mono text-[10px] tracking-[0.06em] text-muted">
            {{ education.period }}
          </p>
          <p class="prose-muted mt-6 max-w-[55ch] text-[13px]">
            {{ education.notes }}
          </p>

          <div class="mt-10 border-t border-line pt-7">
            <p class="mono-label">How I work</p>
            <div class="mt-5 grid gap-3 sm:grid-cols-2">
              <div v-for="principle in principles" :key="principle.title" class="principle-card">
                <strong>{{ principle.title }}</strong>
                <span>{{ principle.text }}</span>
              </div>
            </div>
          </div>
        </div>

        <aside class="background-card !bg-[var(--surface)]" data-reveal style="--reveal-delay: 100ms">
          <div class="detail-block !border-t-0 !pt-0">
            <p class="mono-label">Languages</p>
            <ul class="mt-4 space-y-3">
              <li
                v-for="language in languages"
                :key="language.name"
                class="flex items-baseline justify-between gap-4 text-[13px]"
              >
                <span>{{ language.name }}</span>
                <span class="font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                  {{ language.level }}
                </span>
              </li>
            </ul>
          </div>

          <div class="detail-block">
            <p class="mono-label">Details</p>
            <ul class="mt-4 space-y-3 text-[13px]">
              <li class="flex items-baseline justify-between gap-4">
                <span class="text-muted">Based in</span><span>Dubai, UAE</span>
              </li>
              <li class="flex items-baseline justify-between gap-4">
                <span class="text-muted">Time zone</span><span>GST · UTC+4</span>
              </li>
              <li class="flex items-baseline justify-between gap-4">
                <span class="text-muted">Status</span><span class="text-[var(--success)]">Open to roles</span>
              </li>
            </ul>
          </div>

          <div class="detail-block !pb-0">
            <p class="mono-label">Elsewhere</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <a
                :href="profile.github"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-ghost !h-9 !px-3 !text-[11px]"
              >GitHub ↗</a>
              <a
                :href="profile.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-ghost !h-9 !px-3 !text-[11px]"
              >LinkedIn ↗</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
