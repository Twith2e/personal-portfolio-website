export type Theme = "light" | "dark";

const FADE_MS = 300;
let settle: number | undefined;

/**
 * Switch theme with a short colour fade. Once the fade is over the glass is told to re-read
 * the page's colours: it samples them on the switch itself, mid-fade, and would otherwise
 * keep a stale tint.
 */
export const systemTheme = (): Theme =>
  matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

/**
 * The site follows the OS theme. A manual pick is saved with the OS theme it was made under
 * ("dark:light" = dark chosen while the OS was light), and is dropped as soon as the OS theme
 * changes, so the site goes back to following the system.
 */
export function setTheme(next: Theme, { remember = true } = {}) {
  const root = document.documentElement;
  const fade = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (fade) root.dataset.themeFade = "";
  root.dataset.theme = next;
  try {
    if (remember && next !== systemTheme()) {
      localStorage.setItem("theme", `${next}:${systemTheme()}`);
    } else {
      localStorage.removeItem("theme");
    }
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

/** Follow live OS theme changes; returns a cleanup function. */
export function followSystemTheme() {
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => setTheme(systemTheme(), { remember: false });
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
