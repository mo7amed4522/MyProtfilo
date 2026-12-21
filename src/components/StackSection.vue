<script setup lang="ts">
import { stack } from "@/data/portfolio";
</script>

<template>
  <section id="stack" class="section">
    <div class="page">
      <div class="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <header class="lg:sticky lg:top-28 lg:self-start" data-reveal>
          <span class="eyebrow">03 — Stack</span>
          <h2 class="section-title">Tools picked for the job.</h2>
          <p class="prose-muted mt-4 max-w-md">
            Go and Node.js on the server, Flutter on the client, Odoo where the
            business already runs on it. No stack for its own sake — the boring
            choice that survives a production incident wins.
          </p>
          <p class="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            Daily driver: Go · Flutter · PostgreSQL
          </p>
        </header>

        <div data-reveal>
          <div v-for="group in stack" :key="group.label" class="spec-row">
            <h3 class="spec-label">{{ group.label }}</h3>
            <ul class="flex flex-wrap items-baseline gap-x-1.5 gap-y-1.5">
              <li
                v-for="(item, index) in group.items"
                :key="item"
                class="text-[14.5px] leading-[1.6] text-ink"
              >
                {{ item }}<span
                  v-if="index < group.items.length - 1"
                  class="ml-1.5 text-[var(--line-strong)]"
                  aria-hidden="true"
                  >·</span
                >
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
