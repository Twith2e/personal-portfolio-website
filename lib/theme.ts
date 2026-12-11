export type Theme = "light" | "dark";

const FADE_MS = 300;
let settle: number | undefined;

/**
 * Switch theme with a short colour fade. Once the fade is over the glass is told to re-read
 * the page's colours: it samples them on the switch itself, mid-fade, and would otherwise
 * keep a stale tint.
 */
export function setTheme(next: Theme) {
  const root = document.documentElement;
  const fade = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (fade) root.dataset.themeFade = "";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}

  window.clearTimeout(settle);
  settle = window.setTimeout(
    () => {
      delete root.dataset.themeFade;
      // Any change to <html>'s style makes the glass engine re-read every colour.
      root.style.setProperty("--theme-settled", String(Date.now()));
    },
    fade ? FADE_MS + 50 : 0,
  );
}
