<script setup lang="ts">
import { roles } from "@/data/portfolio";
</script>

<template>
  <section id="experience" class="section">
    <div class="page">
      <header class="max-w-2xl" data-reveal>
        <span class="eyebrow">02 — Experience</span>
        <h2 class="section-title">Six years of taking ownership.</h2>
        <p class="prose-muted mt-4 max-w-xl">
          From Flutter apps in Dubai to ERP work in Egypt and backend services
          in Sweden — each role added a layer: product, platform, then the
          systems underneath both.
        </p>
      </header>

      <div class="mt-12">
        <article
          v-for="(role, index) in roles"
          :key="role.company + role.period"
          class="grid gap-5 border-t border-line py-9 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12 md:py-11"
          :class="{ 'border-b': index === roles.length - 1 }"
          data-reveal
        >
          <div class="md:pt-1">
            <p class="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              {{ role.period }}
            </p>
            <p class="mt-1.5 text-[12.5px] text-muted">{{ role.location }}</p>
            <span
              v-if="role.current"
              class="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent"
            >
              <span class="status-dot" aria-hidden="true" />
              Current
            </span>
          </div>

          <div>
            <h3 class="text-[1.1rem] font-medium tracking-[-0.015em]">
              {{ role.role }}
            </h3>
            <p class="mt-1 flex flex-wrap items-baseline gap-x-2 text-[13.5px] text-muted">
              <a
                v-if="role.href"
                :href="role.href"
                target="_blank"
                rel="noopener noreferrer"
                class="underline-sweep transition-colors hover:text-accent"
              >
                {{ role.company }}
              </a>
              <span v-else>{{ role.company }}</span>
              <span class="text-[var(--line-strong)]" aria-hidden="true">/</span>
              <span>{{ role.summary }}</span>
            </p>

            <ul class="mt-5 space-y-2.5">
              <li
                v-for="point in role.points"
                :key="point"
                class="relative pl-4 text-[14px] leading-[1.7] text-muted before:absolute before:left-0 before:top-[0.62em] before:h-[1px] before:w-2 before:bg-[var(--line-strong)]"
              >
                {{ point }}
              </li>
            </ul>

            <ul class="mt-5 flex flex-wrap gap-1.5" :aria-label="`${role.company} technologies`">
              <li v-for="tech in role.stack" :key="tech" class="tag">{{ tech }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
