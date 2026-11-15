"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Locale } from "@/lib/content";

type Theme = "light" | "dark";

type UiContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: Theme;
  toggleTheme: () => void;
};

const UiContext = createContext<UiContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  // English is the default surface. Bengali is opt-in and persists.
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    try {
      // A shared link may pin the language: /?lang=en
      const param = new URLSearchParams(window.location.search).get("lang");
      const storedLocale = window.localStorage.getItem("km-locale");
      const next =
        param === "en" || param === "bn"
          ? param
          : storedLocale === "en" || storedLocale === "bn"
            ? storedLocale
            : "en";
      setLocaleState(next);
      document.documentElement.lang = next;
      if (param === "en" || param === "bn") window.localStorage.setItem("km-locale", next);

      const storedTheme = window.localStorage.getItem("km-theme");
      if (storedTheme === "dark") setTheme("dark");
    } catch {
      /* storage can be unavailable in private modes */
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("km-locale", next);
    } catch {
      /* no-op */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem("km-theme", next);
      } catch {
        /* no-op */
      }
      return next;
    });
  }, []);

  return (
    <UiContext.Provider value={{ locale, setLocale, theme, toggleTheme }}>
      {children}
    </UiContext.Provider>
  );
}

export function useUi() {
  const context = useContext(UiContext);
  if (!context) throw new Error("useUi must be used inside Providers");
  return context;
}
