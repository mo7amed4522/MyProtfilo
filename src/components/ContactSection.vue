<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import { profile } from "@/data/portfolio";

const copied = ref(false);
const failed = ref(false);
let timer: number | undefined;

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    copied.value = true;
    failed.value = false;
  } catch {
    failed.value = true;
    window.location.href = `mailto:${profile.email}`;
  }

  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    copied.value = false;
    failed.value = false;
  }, 2400);
}

onBeforeUnmount(() => window.clearTimeout(timer));

const links = [
  { label: "LinkedIn", value: "in/mo7amed4522", href: profile.linkedin },
  { label: "GitHub", value: "@mo7amed4522", href: profile.github },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
];
</script>

<template>
  <section id="contact" class="section">
    <div class="page">
      <div class="contact-panel" data-reveal>
        <div class="relative">
          <span class="eyebrow">06 — Start a conversation</span>
          <h2 class="contact-title">
            Have something<br />worth <span class="serif text-accent">building well?</span>
          </h2>
          <p class="prose-muted mt-6 max-w-xl">
            I’m open to senior backend and mobile roles in the UAE, and to
            select Go, Flutter and Odoo projects. Tell me what you’re building.
          </p>
        </div>

        <div class="relative mt-10 flex flex-col gap-7 border-t border-line pt-8 lg:flex-row lg:items-end lg:justify-between">
          <div class="min-w-0">
            <p class="mono-label">Email me directly</p>
            <div class="mt-3 flex flex-wrap items-center gap-3">
              <a
                :href="`mailto:${profile.email}`"
                class="underline-sweep break-all text-[clamp(1.15rem,2.8vw,1.8rem)] font-semibold tracking-[-0.035em]"
              >
                {{ profile.email }}
              </a>
              <button
                type="button"
                class="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                aria-label="Copy email address"
                @click="copyEmail"
              >
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                </svg>
              </button>
            </div>
            <p class="mt-2 h-4 font-mono text-[9px] uppercase tracking-[0.09em] text-accent" aria-live="polite">
              <span v-if="copied">Copied to clipboard</span>
              <span v-else-if="failed">Opening your mail client…</span>
            </p>
          </div>

          <div class="flex flex-none flex-wrap gap-3">
            <a :href="`mailto:${profile.email}`" class="btn btn-primary">
              Start a conversation
              <svg class="arrow h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a :href="profile.cv" download class="btn btn-ghost">Résumé</a>
          </div>
        </div>

        <dl class="contact-links relative">
          <div v-for="link in links" :key="link.label" class="contact-link">
            <dt class="mono-label">{{ link.label }}</dt>
            <dd class="mt-2 text-[12px]">
              <a
                :href="link.href"
                :target="link.label === 'Phone' ? undefined : '_blank'"
                rel="noopener noreferrer"
                class="underline-sweep transition-colors hover:text-accent"
              >
                {{ link.value }}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
