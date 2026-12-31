"use client";

/**
 * FLEX SHOP — Theme provider
 *
 * Initialise le thème depuis le Zustand store (persisté dans localStorage)
 * et l'applique sur l'élément <html> via la classe "dark"/"light".
 * Écoute aussi les changements de préférence système.
 */
import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { useThemeStore, applyTheme, type Theme } from "@/stores/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(
    useThemeStore.subscribe,
    () => useThemeStore.getState().theme,
    () => "system"
  );

  useEffect(() => {
    applyTheme(theme);

    if (theme === "system") {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => applyTheme("system");
      media.addEventListener("change", handler);
      return () => media.removeEventListener("change", handler);
    }
  }, [theme]);

  return <>{children}</>;
}
