"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  applyAppearance,
  applyTheme,
  readAppearance,
  readStoredTheme,
  storeTheme,
  systemTheme,
  type Appearance,
  type Theme,
} from "@/lib/theme";

interface ThemeValue {
  /** null until the stored choice has been read, so nothing flashes. */
  theme: Theme | null;
  setTheme: (theme: Theme) => void;
  appearance: Appearance;
  setAppearance: (appearance: Appearance) => void;
}

const ThemeContext = createContext<ThemeValue>({
  theme: null,
  setTheme: () => {},
  appearance: "classic",
  setAppearance: () => {},
});

/**
 * Holds the dark-mode choice for the app.
 *
 * The document already carries the right attribute before React wakes up (see
 * THEME_BOOTSTRAP_SCRIPT); this only keeps React in step so a switch repaints
 * everywhere at once and survives a reload.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme | null>(null);
  const [appearance, setAppearanceState] = useState<Appearance>("classic");

  useEffect(() => {
    setThemeState(readStoredTheme() ?? systemTheme());
    setAppearanceState(readAppearance());
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    storeTheme(next);
    applyTheme(next);
  }, []);

  const setAppearance = useCallback((next: Appearance) => {
    setAppearanceState(next);
    applyAppearance(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, appearance, setAppearance }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeValue {
  return useContext(ThemeContext);
}