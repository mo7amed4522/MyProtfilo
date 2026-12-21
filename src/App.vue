<script setup lang="ts">
import { onMounted } from "vue";
import SiteHeader from "@/components/SiteHeader.vue";
import HeroSection from "@/components/HeroSection.vue";
import WorkSection from "@/components/WorkSection.vue";
import BannersSection from "@/components/BannersSection.vue";
import ExperienceSection from "@/components/ExperienceSection.vue";
import StackSection from "@/components/StackSection.vue";
import BackgroundSection from "@/components/BackgroundSection.vue";
import ContactSection from "@/components/ContactSection.vue";
import SiteFooter from "@/components/SiteFooter.vue";
import ScrollProgress from "@/components/ScrollProgress.vue";
import { useTheme } from "@/composables/useTheme";
import { useReveal } from "@/composables/useReveal";

const { init } = useTheme();

onMounted(init);
useReveal();
</script>

<template>
  <a
    href="#work"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[13px] focus:text-[var(--bg)]"
  >
    Skip to content
  </a>

  <div class="ambient-backdrop" aria-hidden="true">
    <span class="ambient-orb ambient-orb--accent" />
    <span class="ambient-orb ambient-orb--secondary" />
    <span class="ambient-orb ambient-orb--low" />
  </div>

  <div class="grid-veil" aria-hidden="true" />

  <ScrollProgress />

  <SiteHeader />

  <main class="relative z-10">
    <HeroSection />
    <WorkSection />
    <BannersSection />
    <ExperienceSection />
    <StackSection />
    <BackgroundSection />
    <ContactSection />
  </main>

  <SiteFooter />
</template>
