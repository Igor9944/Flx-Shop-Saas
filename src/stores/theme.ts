/**
 * FLEX SHOP — Theme store (Zustand)
 *
 * Manages dark/light/system theme preference.
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark" | "system";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "system",

      setTheme: (theme) => {
        set({ theme });
        applyTheme(theme);
      },

      toggleTheme: () => {
        set((state) => {
          const next =
            state.theme === "light" ? "dark" : state.theme === "dark" ? "system" : "light";
          applyTheme(next);
          return { theme: next };
        });
      },
    }),
    {
      name: "flex-shop-theme",
    }
  )
);

export function applyTheme(theme: Theme) {
  if (typeof window === "undefined") return;

  const root = window.document.documentElement;
  root.classList.remove("light", "dark");

  if (theme === "system") {
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    root.classList.add(system);
    return;
  }

  root.classList.add(theme);
}

export { useThemeStore as theme };
