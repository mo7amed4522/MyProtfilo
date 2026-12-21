<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import ThemeToggle from "./ThemeToggle.vue";
import { portrait, profile } from "@/data/portfolio";

const links = [
  { id: "work", label: "Work" },
  { id: "visuals", label: "Visuals" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
];

const scrolled = ref(false);
const active = ref("top");
const menuOpen = ref(false);
let spy: IntersectionObserver | null = null;

function onScroll() {
  scrolled.value = window.scrollY > 16;
}

function close() {
  menuOpen.value = false;
  document.body.style.overflow = "";
}

function open() {
  menuOpen.value = true;
  document.body.style.overflow = "hidden";
}

function toggleMenu() {
  menuOpen.value ? close() : open();
}

function go(id: string) {
  close();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") close();
}

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("keydown", onKeydown);
  onScroll();

  spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active.value = entry.target.id;
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );

  ["top", ...links.map((link) => link.id)].forEach((id) => {
    const element = document.getElementById(id);
    if (element) spy?.observe(element);
  });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("keydown", onKeydown);
  spy?.disconnect();
  document.body.style.overflow = "";
});
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <div class="header-shell">
      <a
        href="#top"
        class="header-brand"
        aria-label="Khaled Mohamed — home"
        @click.prevent="go('top')"
      >
        <img
          :src="portrait.src"
          alt=""
          width="72"
          height="72"
          class="header-avatar"
          aria-hidden="true"
        />
        <span class="hidden text-[12px] font-semibold tracking-[-0.02em] sm:block">
          Khaled Mohamed
          <span class="mt-0.5 block font-mono text-[8px] font-normal uppercase tracking-[0.13em] text-muted">
            Software Engineer · Dubai
          </span>
        </span>
      </a>

      <nav class="hidden items-center gap-0.5 lg:flex" aria-label="Sections">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          class="nav-link"
          :class="{ 'is-active': active === link.id }"
          :aria-current="active === link.id ? 'true' : undefined"
          @click.prevent="go(link.id)"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="flex flex-none items-center gap-2">
        <ThemeToggle />
        <a
          href="#contact"
          class="btn btn-primary !hidden !h-10 !rounded-[10px] !px-4 !text-[11px] sm:!inline-flex"
          @click.prevent="go('contact')"
        >
          Let’s talk
          <svg
            class="h-3 w-3"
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
        </a>

        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-[10px] border border-line text-ink lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="toggleMenu"
        >
          <svg
            v-if="!menuOpen"
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg
            v-else
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="menuOpen" id="mobile-menu" class="header-sheet lg:hidden">
        <nav class="flex flex-col p-3" aria-label="Sections">
          <a
            v-for="(link, index) in links"
            :key="link.id"
            :href="`#${link.id}`"
            class="flex items-center justify-between rounded-[10px] px-3 py-3.5 text-[14px] font-medium transition-colors hover:bg-surface-2"
            @click.prevent="go(link.id)"
          >
            {{ link.label }}
            <span class="font-mono text-[9px] text-muted">0{{ index + 1 }}</span>
          </a>
          <a :href="profile.cv" download class="btn btn-ghost mt-3 w-full">
            Download résumé
          </a>
        </nav>
      </div>
    </transition>
  </header>
</template>
