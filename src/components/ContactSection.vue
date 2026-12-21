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
      <div data-reveal>
        <span class="eyebrow">05 — Contact</span>
        <h2
          class="mt-6 max-w-3xl text-[clamp(2.15rem,5.6vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.045em]"
        >
          Need someone to own the
          <span class="serif text-accent">whole system</span>?
        </h2>
        <p class="prose-muted mt-6 max-w-lg">
          I am open to senior backend and mobile roles in the UAE, and to
          contract work on Go services, Flutter apps or Odoo integrations. Tell
          me what you are building.
        </p>
      </div>

      <div
        class="mt-12 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-start md:justify-between"
        data-reveal
      >
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Email
          </p>
          <div class="mt-2 flex flex-wrap items-center gap-3">
            <a
              :href="`mailto:${profile.email}`"
              class="underline-sweep text-[clamp(1.2rem,3.2vw,1.9rem)] font-medium tracking-[-0.03em]"
            >
              {{ profile.email }}
            </a>
            <button
              type="button"
              class="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-[var(--line-strong)] hover:text-ink"
              aria-label="Copy email address"
              @click="copyEmail"
            >
              <svg
                class="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15V5a2 2 0 0 1 2-2h10" />
              </svg>
            </button>
          </div>
          <p class="mt-2 h-4 font-mono text-[10px] uppercase tracking-[0.1em] text-accent" aria-live="polite">
            <span v-if="copied">Copied to clipboard</span>
            <span v-else-if="failed">Opening your mail client…</span>
          </p>
        </div>

        <div class="flex flex-wrap gap-2.5">
          <a :href="`mailto:${profile.email}`" class="btn btn-primary">
            Start a conversation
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
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a :href="profile.cv" download class="btn btn-ghost">Résumé (PDF)</a>
        </div>
      </div>

      <dl class="mt-10 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-3">
        <div v-for="link in links" :key="link.label" class="bg-surface p-5">
          <dt class="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {{ link.label }}
          </dt>
          <dd class="mt-2 text-[13.5px]">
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
  </section>
</template>
