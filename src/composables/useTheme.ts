import { ref } from "vue";

const STORAGE_KEY = "kh-theme";
const isDark = ref(
  typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark"),
);

function apply(dark: boolean) {
  isDark.value = dark;
  document.documentElement.classList.toggle("dark", dark);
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
          apply(event.matches);
        }
      });
  }

  function toggle() {
    apply(!isDark.value);
    localStorage.setItem(STORAGE_KEY, isDark.value ? "dark" : "light");
  }

  return { isDark, init, toggle };
}
