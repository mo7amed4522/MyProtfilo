<script setup lang="ts">
import { stack } from "@/data/portfolio";
</script>

<template>
  <section id="stack" class="section">
    <div class="page">
      <div class="grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-20">
        <header class="lg:sticky lg:top-32 lg:self-start" data-reveal>
          <span class="eyebrow">04 — Technical stack</span>
          <h2 class="section-title">The right tool.<br />The simplest system.</h2>
          <p class="prose-muted mt-5 max-w-md">
            Go and Node.js on the server, Flutter on the client, Odoo where the
            business already runs on it. Chosen for reliability, not novelty.
          </p>
          <div class="mt-8 inline-flex items-center gap-3 rounded-[12px] border border-line bg-surface px-4 py-3">
            <span class="status-dot" aria-hidden="true" />
            <p class="font-mono text-[9px] uppercase tracking-[0.09em] text-muted">
              Daily driver: Go · Flutter · PostgreSQL
            </p>
          </div>
        </header>

        <div class="stack-panel" data-reveal style="--reveal-delay: 100ms">
          <div v-for="(group, index) in stack" :key="group.label" class="spec-row">
            <h3 class="spec-label">
              <span class="mr-2 text-[var(--muted-2)]">0{{ index + 1 }}</span>
              {{ group.label }}
            </h3>
            <ul class="flex flex-wrap items-baseline gap-x-1.5 gap-y-2">
              <li
                v-for="(item, itemIndex) in group.items"
                :key="item"
                class="text-[13px] leading-[1.65] text-ink-soft"
              >
                {{ item }}<span
                  v-if="itemIndex < group.items.length - 1"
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
