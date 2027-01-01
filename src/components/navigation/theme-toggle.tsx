"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/stores/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({
  locale = "fr",
  className,
}: {
  locale?: string;
  className?: string;
}) {
  const { setTheme } = useThemeStore();
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const theme = useSyncExternalStore(
    useThemeStore.subscribe,
    () => useThemeStore.getState().theme,
    () => "system"
  );

  const isDark =
    isClient &&
    (theme === "dark" ||
      (theme === "system" &&
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches));

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const label = isDark
    ? locale === "en"
      ? "Switch to light mode"
      : "Passer en mode clair"
    : locale === "en"
      ? "Switch to dark mode"
      : "Passer en mode sombre";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-sky-400" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
