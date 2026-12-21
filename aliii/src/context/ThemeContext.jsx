import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import heroLight from '../assets/backgrounds/hero-light.jpg';
import heroDark from '../assets/backgrounds/hero-dark.jpg';
import sanctuaryLight from '../assets/backgrounds/sanctuary-light.jpg';
import sanctuaryDark from '../assets/backgrounds/sanctuary-dark.jpg';
import hopeLight from '../assets/backgrounds/hope-light.jpg';
import hopeDark from '../assets/backgrounds/hope-dark.jpg';

export const THEME_STORAGE_KEY = 'aliii-theme';

export const THEME_BACKGROUNDS = {
  hero: {
    light: heroLight,
    dark: heroDark,
    alt: 'Peaceful sky background',
  },
  sanctuary: {
    light: sanctuaryLight,
    dark: sanctuaryDark,
    alt: 'Serene devotional background',
  },
  hope: {
    light: hopeLight,
    dark: hopeDark,
    alt: 'Hopeful horizon background',
  },
};

const ALL_BG_URLS = [
  heroLight,
  heroDark,
  sanctuaryLight,
  sanctuaryDark,
  hopeLight,
  hopeDark,
];

function getInitialThemeState() {
  if (typeof window === 'undefined') {
    return { theme: 'light', hasManualPreference: false };
  }

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return { theme: saved, hasManualPreference: true };
    }
  } catch (e) {
    // Ignore storage access errors (e.g. privacy mode)
  }

  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  return {
    theme: prefersDark ? 'dark' : 'light',
    hasManualPreference: false,
  };
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const initial = useMemo(() => getInitialThemeState(), []);
  const [theme, setThemeState] = useState(initial.theme);
  const [hasManualPreference, setHasManualPreference] = useState(initial.hasManualPreference);
  const [backgroundsReady, setBackgroundsReady] = useState(false);

  // Sync data-theme attribute & browser theme-color meta tag
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0c1224' : '#fdf6ee');
    }
  }, [theme]);

  // Listen to OS theme preference changes only if user hasn't manually overridden it
  useEffect(() => {
    if (hasManualPreference || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event) => {
      setThemeState(event.matches ? 'dark' : 'light');
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    // Fallback for older Safari
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, [hasManualPreference]);

  // Preload all light and dark background images for zero-flash switching
  useEffect(() => {
    let active = true;
    let loadedCount = 0;

    ALL_BG_URLS.forEach((src) => {
      const img = new Image();
      const markDone = () => {
        loadedCount += 1;
        if (active && loadedCount >= ALL_BG_URLS.length) {
          setBackgroundsReady(true);
        }
      };
      img.onload = markDone;
      img.onerror = markDone;
      img.src = src;
    });

    return () => {
      active = false;
    };
  }, []);

  const setTheme = useCallback((nextTheme) => {
    if (nextTheme !== 'light' && nextTheme !== 'dark') return;
    setThemeState(nextTheme);
    setHasManualPreference(true);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (e) {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      setHasManualPreference(true);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (e) {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === 'dark',
      toggleTheme,
      setTheme,
      backgrounds: THEME_BACKGROUNDS,
      backgroundsReady,
    }),
    [theme, toggleTheme, setTheme, backgroundsReady]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
