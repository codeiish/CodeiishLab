import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALES } from "./translations";

/* Server-only — reads the "locale" cookie for the initial <html lang/dir>
   and LocaleProvider value, so there's no flash of the wrong language. */
export async function getServerLocale() {
  const cookieStore = await cookies();
  const value = cookieStore.get("locale")?.value;
  return LOCALES.includes(value) ? value : DEFAULT_LOCALE;
}
