'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { THEME_STORAGE_KEY, type Theme } from '@/lib/theme';

/**
 * Theme state.
 *
 * Deliberately hand-rolled rather than pulling in a dependency: the
 * architecture specifies "React Context + localStorage" (ARCHITECTURE.md
 * §9.1), and this is genuinely global but genuinely tiny — the one case where
 * context is the right tool.
 *
 * The no-flash script lives in src/app/layout.tsx and runs BEFORE paint, so
 * `data-theme` is already correct on first render. This provider only handles
 * subsequent changes.
 */

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Initialised from the DOM, which the pre-paint script already set. Reading
  // it here rather than defaulting to 'light' avoids a one-frame mismatch.
  const [theme, setThemeState] = useState<Theme>('light');

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === 'dark' || current === 'light') setThemeState(current);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private browsing or blocked storage. The theme still applies for this
      // session; only persistence is lost. Not worth surfacing to the user.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  // Follow the OS preference until the user makes an explicit choice.
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      const hasExplicitChoice = window.localStorage.getItem(THEME_STORAGE_KEY) !== null;
      if (hasExplicitChoice) return;
      const next: Theme = event.matches ? 'dark' : 'light';
      setThemeState(next);
      document.documentElement.dataset.theme = next;
    };

    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>.');
  }
  return context;
}
