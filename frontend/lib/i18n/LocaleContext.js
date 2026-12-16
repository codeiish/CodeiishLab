"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { DEFAULT_LOCALE, RTL_LOCALES, translations } from "./translations";

const LocaleContext = createContext({
  locale: DEFAULT_LOCALE,
  dir: "ltr",
  t: (key) => key,
  setLocale: () => {},
});

const COOKIE_NAME = "locale";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

/* Client provider — initialLocale comes from the "locale" cookie, read
   server-side in app/layout.js so <html lang/dir> is correct on first
   paint (no flash of the wrong direction). Switching locale writes the
   cookie and reloads, so every server component re-reads it too. */
export function LocaleProvider({ initialLocale, children }) {
  const locale = LOCALES_INCLUDES(initialLocale) ? initialLocale : DEFAULT_LOCALE;
  const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";

  const t = useCallback(
    (key) => translations[locale]?.[key] ?? translations[DEFAULT_LOCALE]?.[key] ?? key,
    [locale],
  );

  const setLocale = useCallback((next) => {
    document.cookie = `${COOKIE_NAME}=${next}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
    window.location.reload();
  }, []);

  const value = useMemo(() => ({ locale, dir, t, setLocale }), [locale, dir, t, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

function LOCALES_INCLUDES(value) {
  return value === "en" || value === "fa";
}

export function useLocale() {
  return useContext(LocaleContext);
}
