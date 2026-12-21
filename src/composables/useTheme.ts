import { ref } from "vue";

const STORAGE_KEY = "kh-theme";
const META_LIGHT = "#f4f6fa";
const META_DARK = "#070a0f";

const isDark = ref(
  typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark"),
);

let transitionTimer: number | undefined;

function syncMetaThemeColor(dark: boolean) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = dark ? META_DARK : META_LIGHT;
}

function apply(dark: boolean, animate = false) {
  isDark.value = dark;

  const root = document.documentElement;

  if (animate && typeof window !== "undefined") {
    root.classList.add("is-theme-switching");
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(
      () => root.classList.remove("is-theme-switching"),
      420,
    );
  }

  root.classList.toggle("dark", dark);
  syncMetaThemeColor(dark);
}

export function useTheme() {
  function init() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") {
      apply(stored === "dark");
    } else {
      apply(window.matchMedia("(prefers-color-scheme: dark)").matches);
    }

    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (event) => {
        if (!localStorage.getItem(STORAGE_KEY)) {
          apply(event.matches, true);
        }
      });
  }

  function toggle() {
    apply(!isDark.value, true);
    localStorage.setItem(STORAGE_KEY, isDark.value ? "dark" : "light");
  }

  return { isDark, init, toggle };
}
