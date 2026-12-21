<script setup lang="ts">
import { roles } from "@/data/portfolio";
</script>

<template>
  <section id="experience" class="section">
    <div class="page">
      <header class="section-heading" data-reveal>
        <div>
          <span class="eyebrow">03 — Experience</span>
          <h2 class="section-title">Six years of ownership,<br />from interface to infrastructure.</h2>
          <p class="prose-muted mt-5 max-w-xl">
            Product engineering in Dubai, backend services in Sweden and ERP
            work in Egypt — each role adding another layer of the system.
          </p>
        </div>
        <span class="section-index">03 / 06 · Career</span>
      </header>

      <div class="experience-list">
        <article
          v-for="(role, index) in roles"
          :key="role.company + role.period"
          class="experience-row"
          data-reveal
        >
          <div class="pt-1">
            <p class="font-mono text-[10px] uppercase tracking-[0.09em] text-muted">
              {{ role.period }}
            </p>
            <p class="mt-2 text-[12px] text-muted">{{ role.location }}</p>
            <span v-if="role.current" class="current-badge">
              <span class="status-dot" aria-hidden="true" />
              Current role
            </span>
            <p v-else class="mt-4 font-mono text-[9px] tracking-[0.1em] text-[var(--muted-2)]">
              /{{ String(index + 1).padStart(2, "0") }}
            </p>
          </div>

          <div>
            <h3 class="text-[clamp(1.25rem,2vw,1.65rem)] font-semibold tracking-[-0.035em]">
              {{ role.role }}
            </h3>
            <p class="mt-2 flex flex-wrap items-baseline gap-x-2 text-[13px] text-muted">
              <a
                v-if="role.href"
                :href="role.href"
                target="_blank"
                rel="noopener noreferrer"
                class="underline-sweep font-medium text-ink transition-colors hover:text-accent"
              >
                {{ role.company }}
              </a>
              <span v-else class="font-medium text-ink">{{ role.company }}</span>
              <span class="text-[var(--line-strong)]" aria-hidden="true">/</span>
              <span>{{ role.summary }}</span>
            </p>

            <ul class="experience-points mt-6 space-y-3">
              <li v-for="point in role.points" :key="point">{{ point }}</li>
            </ul>

            <ul class="mt-6 flex flex-wrap gap-1.5" :aria-label="`${role.company} technologies`">
              <li v-for="tech in role.stack" :key="tech" class="tag">{{ tech }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
