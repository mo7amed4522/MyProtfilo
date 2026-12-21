<script setup lang="ts">
import { metrics, profile, shippedApps } from "@/data/portfolio";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
</script>

<template>
  <section id="top" class="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
    <div class="hero-glow" aria-hidden="true" />

    <div class="page relative">
      <div
        class="grid items-start gap-14 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-20"
      >
        <!-- Intro -->
        <div>
          <p
            class="inline-flex items-center gap-2.5 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
            data-reveal
          >
            <span class="status-dot" aria-hidden="true" />
            {{ profile.availability }}
          </p>

          <h1
            class="mt-7 text-[clamp(2.9rem,6.6vw,4.9rem)] font-medium leading-[0.94] tracking-[-0.045em]"
            data-reveal
            style="--reveal-delay: 60ms"
          >
            Khaled<br class="sm:hidden" />
            Mohamed
          </h1>

          <p
            class="mt-5 font-serif text-[clamp(1.45rem,3.2vw,2.05rem)] italic leading-[1.18] text-muted"
            data-reveal
            style="--reveal-delay: 120ms"
          >
            Senior software engineer — backend, mobile, ERP.
          </p>

          <p
            class="mt-6 max-w-[52ch] text-[15px] leading-[1.78] text-muted"
            data-reveal
            style="--reveal-delay: 180ms"
          >
            {{ profile.intro }}
          </p>

          <div
            class="mt-8 flex flex-wrap items-center gap-3"
            data-reveal
            style="--reveal-delay: 240ms"
          >
            <button type="button" class="btn btn-primary" @click="scrollTo('work')">
              Selected work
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
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
              </svg>
              Download CV
            </a>
          </div>

          <dl
            class="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-7 sm:grid-cols-4"
            data-reveal
            style="--reveal-delay: 300ms"
          >
            <div v-for="metric in metrics" :key="metric.label">
              <dt class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {{ metric.label }}
              </dt>
              <dd class="mt-1.5 text-[1.65rem] font-medium leading-none tracking-tight">
                {{ metric.value }}
              </dd>
            </div>
          </dl>
        </div>

        <!-- Current role + shipped apps -->
        <aside class="space-y-4" data-reveal style="--reveal-delay: 200ms">
          <div class="card p-6">
            <div class="flex items-center justify-between">
              <span class="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Currently
              </span>
              <span class="status-dot" aria-hidden="true" />
            </div>

            <p class="mt-6 font-mono text-[11px] tracking-tight text-muted">
              Feb 2026 — Present · Dubai
            </p>
            <h2 class="mt-2 text-[17px] font-medium tracking-tight">
              Senior Software Engineer
            </h2>
            <a
              href="https://nooralmamzar.com"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-1 inline-flex items-center gap-1.5 text-[13.5px] text-muted transition-colors hover:text-accent"
            >
              Noor Al Mamzar Medical Center
              <svg
                class="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>

            <dl class="mt-6 space-y-3 border-t border-line pt-4 text-[13px]">
              <div class="flex items-baseline justify-between gap-4">
                <dt class="text-muted">Systems</dt>
                <dd>7 production servers</dd>
              </div>
              <div class="flex items-baseline justify-between gap-4">
                <dt class="text-muted">Integrations</dt>
                <dd>Odoo ERP · payments</dd>
              </div>
              <div class="flex items-baseline justify-between gap-4">
                <dt class="text-muted">Core stack</dt>
                <dd class="text-right">Go · Flutter · Odoo</dd>
              </div>
            </dl>
          </div>

          <div class="rounded-[14px] border border-dashed border-line p-6">
            <span class="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Live on the stores
            </span>
            <ul class="mt-4 space-y-0">
              <li
                v-for="app in shippedApps"
                :key="app.name"
                class="flex items-baseline justify-between gap-4 border-t border-line py-2.5 first:border-t-0 first:pt-0"
              >
                <span class="text-[13.5px]">{{ app.name }}</span>
                <span class="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                  {{ app.platform }}
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
