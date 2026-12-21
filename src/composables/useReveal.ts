import { onBeforeUnmount, onMounted } from "vue";

/**
 * Fades elements marked with `data-reveal` into view once, as they enter
 * the viewport. Falls back to a visible state without IntersectionObserver.
 */
export function useReveal() {
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => observer?.observe(element));
  });

  onBeforeUnmount(() => observer?.disconnect());
}
