<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import ThemeToggle from "./ThemeToggle.vue";
import { profile } from "@/data/portfolio";

const links = [
  { id: "work", label: "Work" },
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
  scrolled.value = window.scrollY > 12;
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
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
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
    const el = document.getElementById(id);
    if (el) spy?.observe(el);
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
  <header
    class="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
    :class="
      scrolled
        ? 'header-bar border-b border-line'
        : 'border-b border-transparent'
    "
  >
    <div class="page flex h-[68px] items-center justify-between gap-6">
      <a
        href="#top"
        class="group flex items-center gap-3"
        aria-label="Khaled Mohamed — home"
        @click.prevent="go('top')"
      >
        <span
          class="grid h-9 w-9 place-items-center rounded-full border border-line font-serif text-[15px] leading-none text-ink transition-colors duration-300 group-hover:border-accent group-hover:text-accent"
          aria-hidden="true"
        >
          km
        </span>
        <span class="hidden text-[13px] font-medium tracking-tight sm:block">
          Khaled Mohamed
          <span class="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Senior Software Engineer
          </span>
        </span>
      </a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Sections">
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

      <div class="flex items-center gap-2">
        <ThemeToggle />
        <a
          :href="profile.cv"
          download
          class="hidden h-9 items-center gap-2 rounded-full bg-ink px-4 text-[12px] font-medium text-[var(--bg)] transition-colors duration-200 hover:bg-accent hover:text-white sm:inline-flex"
        >
          Résumé
          <svg
            class="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
            <path d="M4 19h16" />
          </svg>
        </a>

        <button
          type="button"
          class="grid h-9 w-9 place-items-center rounded-full border border-line text-ink md:hidden"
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
      <div
        v-if="menuOpen"
        id="mobile-menu"
        class="header-sheet border-t border-line md:hidden"
      >
        <nav class="page flex flex-col py-4" aria-label="Sections">
          <a
            v-for="link in links"
            :key="link.id"
            :href="`#${link.id}`"
            class="flex items-center justify-between border-b border-line py-3.5 text-[15px]"
            @click.prevent="go(link.id)"
          >
            {{ link.label }}
            <span class="font-mono text-[10px] text-muted">0{{ links.indexOf(link) + 1 }}</span>
          </a>
          <a
            :href="profile.cv"
            download
            class="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-[13px] font-medium text-[var(--bg)]"
          >
            Download résumé
          </a>
        </nav>
      </div>
    </transition>
  </header>
</template>
