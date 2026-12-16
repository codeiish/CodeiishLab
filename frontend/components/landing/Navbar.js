import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/BrandLogo";
import { MobileMenu } from "@/components/landing/MobileMenu";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { getServerLocale } from "@/lib/i18n/getServerLocale";
import { translate } from "@/lib/i18n/translations";

/* Sticky landing navbar (server component). Interactive bits live
   in MobileMenu, the only client component on the landing page. */

export async function Navbar() {
  const locale = await getServerLocale();
  const t = (key) => translate(locale, key);

  const NAV_LINKS = [
    { label: t("nav.docs"), href: "/docs" },
    { label: t("nav.learn"), href: "#learn" },
    { label: t("nav.community"), href: "#community" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-faded-gray bg-paper-white">
      <div className="mx-auto flex h-[64px] w-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <BrandLogo size={32} wordmarkSize="text-[28px]" priority />

        {/* Desktop */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="nav-link font-codingo-sans text-nav-label leading-nav-label font-bold tracking-nav-label text-pencil-gray uppercase"
            >
              {link.label}
            </Link>
          ))}
          <LanguageToggle />
          <Button variant="outline" size="sm" href="/login">
            {t("nav.login")}
          </Button>
          <Button variant="primary" size="sm" href="/signup">
            {t("nav.getStarted")}
          </Button>
        </nav>

        {/* Mobile */}
        <div className="md:hidden">
          <MobileMenu links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
