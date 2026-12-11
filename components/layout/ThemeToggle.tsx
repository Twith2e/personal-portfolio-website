"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { setTheme } from "@/lib/theme";

const ThemeToggle = () => (
  <GlassButton
    size="md"
    pull={false}
    onClick={() =>
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")
    }
    aria-label="Toggle dark mode"
    title="Toggle dark mode"
    className="size-10 px-0! text-foreground!"
  >
    <SunIcon weight="bold" className="hidden dark:block" />
    <MoonIcon weight="bold" className="block dark:hidden" />
  </GlassButton>
);

export default ThemeToggle;
