"use client";

import { Languages } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleContext";

/* Small EN/FA switch — shared by the landing Navbar, app Sidebar and
   Settings page. Toggling writes the "locale" cookie and reloads so every
   server component (including the root <html dir>) re-reads it. */
export function LanguageToggle({ className = "" }) {
  const { locale, t, setLocale } = useLocale();

  return (
    <button
      type="button"
      onClick={() => setLocale(locale === "en" ? "fa" : "en")}
      aria-label={t("lang.toggle")}
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-faded-gray bg-paper-white px-3 py-1.5 font-codingo-sans text-[12px] font-bold leading-none text-charcoal transition-colors hover:border-eager-green hover:text-eager-green ${className}`}
    >
      <Languages className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      {t("lang.toggle")}
    </button>
  );
}
