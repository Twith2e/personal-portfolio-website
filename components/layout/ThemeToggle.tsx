"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { useEffect } from "react";
import { followSystemTheme, setTheme } from "@/lib/theme";

const ThemeToggle = () => {
  // Switch along with the OS while the page is open.
  useEffect(() => followSystemTheme(), []);

  return (
    <GlassButton
      size="md"
      pull={false}
      onClick={() =>
        setTheme(
          document.documentElement.dataset.theme === "dark" ? "light" : "dark",
        )
      }
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="size-10 px-0! text-foreground!"
    >
      <SunIcon weight="bold" className="hidden dark:block" />
      <MoonIcon weight="bold" className="block dark:hidden" />
    </GlassButton>
  );
};

export default ThemeToggle;
