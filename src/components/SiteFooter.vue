<script setup lang="ts">
const year = new Date().getFullYear();

function toTop() {
  document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
}
</script>

<template>
  <footer class="relative z-10 border-t border-line">
    <div
      class="page flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center"
    >
      <p class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        © {{ year }} Khaled Mohamed · Dubai
      </p>

      <p class="text-[11px] text-muted">
        Built with Vue and TypeScript. Deployed on GitHub Pages.
      </p>

      <a
        href="#top"
        class="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
        @click.prevent="toTop"
      >
        Back to top
        <svg
          class="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.9"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </a>
    </div>
  </footer>
</template>
