/* Footer — full-bleed Eager Green band per design.md.
   Beautiful, polished footer with logo, tagline, link columns,
   social links, and owner credit. Server component.
   White + #d7ffb8 text on green fill. */

import Link from "next/link";
import { BrandMark } from "@/components/BrandLogo";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { getServerLocale } from "@/lib/i18n/getServerLocale";
import { translate } from "@/lib/i18n/translations";

function linkColumns(t) {
  return [
    {
      heading: t("nav.learn"),
      links: [
        { label: t("nav.learn"), href: "#learn" },
        { label: t("nav.community"), href: "#community" },
        { label: "Courses", href: "/app" },
        { label: t("nav.docs"), href: "/docs" },
      ],
    },
    {
      heading: t("settings.account"),
      links: [
        { label: t("nav.login"), href: "/login" },
        { label: t("auth.login.signupLink"), href: "/signup" },
        { label: t("auth.login.forgot"), href: "/forgot-password" },
      ],
    },
    {
      heading: t("footer.terms"),
      links: [
        { label: t("footer.privacy"), href: "/policy" },
        { label: t("footer.terms"), href: "/terms" },
      ],
    },
  ];
}

export async function Footer() {
  const locale = await getServerLocale();
  const t = (key) => translate(locale, key);
  const LINK_COLUMNS = linkColumns(t);

  return (
    <footer className="bg-forest">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-20">
        {/* Top section — logo + tagline */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <Link
            href="/"
            aria-label="CodeiishLabs home"
            className="inline-flex items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-paper-white p-1">
              <BrandMark size={32} />
            </span>
            <span className="font-feather text-[32px] leading-none font-black tracking-[-0.02em] text-paper-white">
              CodeiishLabs
            </span>
          </Link>
          <p className="mt-2 max-w-[320px] font-codingo-sans text-[15px] leading-[1.4] font-medium text-paper-white/80">
            {t("hero.subtitle")}
          </p>
        </div>

        {/* Link columns */}
        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 md:mt-12">
          {LINK_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-codingo-sans text-[13px] leading-[1.23] font-bold uppercase tracking-[0.795px] text-paper-white/60">
                {col.heading}
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-codingo-sans text-[15px] leading-[1.33] font-medium text-paper-white transition-colors duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] hover:text-night-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <hr className="mt-12 border-paper-white/15" />

        {/* Bottom bar — logo mark, social, credit */}
        <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between">
          {/* Left — small logo + copyright */}
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <Link
              href="/"
              aria-label="CodeiishLabs home"
              className="inline-flex items-center gap-2 font-feather text-[20px] leading-none font-black tracking-[-0.02em] text-paper-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-paper-white p-0.5">
                <BrandMark size={20} />
              </span>
              CodeiishLabs
            </Link>
            <p className="font-codingo-sans text-[13px] leading-[1.23] text-paper-white/50">
              © {new Date().getFullYear()} CodeiishLabs. {t("footer.rights")}
            </p>
          </div>

          {/* Right — language toggle */}
          <div className="flex flex-col items-center gap-3 sm:items-end">
            <LanguageToggle className="!border-paper-white/25 !bg-paper-white/10 !text-paper-white hover:!border-paper-white/40 hover:!text-paper-white" />
          </div>
        </div>
      </div>
    </footer>
  );
}
