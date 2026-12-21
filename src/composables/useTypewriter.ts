import { onBeforeUnmount, onMounted, ref } from "vue";

export interface TypewriterOptions {
  /** Delay between characters while typing, in ms. */
  typeSpeed?: number;
  /** Delay between characters while deleting, in ms. */
  deleteSpeed?: number;
  /** How long a completed word stays on screen, in ms. */
  holdTime?: number;
  /** Cycle through the words forever. Set false to type once and stop. */
  loop?: boolean;
  /** Delay before the first keystroke, in ms. */
  startDelay?: number;
}

/**
 * A small typewriter state machine: types a word, holds it, deletes it and
 * moves on. Skips straight to the first word when the visitor asks for
 * reduced motion.
 */
export function useTypewriter(words: string[], options: TypewriterOptions = {}) {
  const {
    typeSpeed = 52,
    deleteSpeed = 24,
    holdTime = 1500,
    loop = true,
    startDelay = 0,
  } = options;

  const text = ref("");
  const wordIndex = ref(0);
  const finished = ref(false);

  let timer: ReturnType<typeof setTimeout> | null = null;
  let stopped = false;
  let phase: "typing" | "holding" | "deleting" = "typing";

  function clear() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function wait(delay: number) {
    timer = setTimeout(step, delay);
  }

  function step() {
    if (stopped) return;

    const word = words[wordIndex.value] ?? "";

    if (phase === "typing") {
      if (text.value.length < word.length) {
        text.value = word.slice(0, text.value.length + 1);
        wait(typeSpeed);
        return;
      }

      if (!loop) {
        finished.value = true;
        return;
      }

      phase = "holding";
      wait(holdTime);
      return;
    }

    if (phase === "holding") {
      phase = "deleting";
      wait(deleteSpeed);
      return;
    }

    if (text.value.length > 0) {
      text.value = text.value.slice(0, -1);
      wait(deleteSpeed);
      return;
    }

    wordIndex.value = (wordIndex.value + 1) % words.length;
    phase = "typing";
    wait(typeSpeed);
  }

  onMounted(() => {
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      text.value = words[0] ?? "";
      finished.value = true;
      return;
    }

    timer = setTimeout(step, startDelay);
  });

  onBeforeUnmount(() => {
    stopped = true;
    clear();
  });

  return { text, wordIndex, finished };
}
