import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { SettingsForm } from "@/components/settings/SettingsForm";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { getServerLocale } from "@/lib/i18n/getServerLocale";
import { translate } from "@/lib/i18n/translations";

export const metadata = {
  title: { absolute: "Settings — CodeiishLabs" },
};

export default async function SettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.onboardingCompleted) redirect("/onboarding");
  const locale = await getServerLocale();
  const t = (key) => translate(locale, key);

  return (
    <div className="mx-auto w-full max-w-[720px]">
      <div className="mb-4 flex items-center gap-3">
        <Link
          href="/app/profile"
          className="inline-flex items-center gap-1 rounded-[12px] border-2 border-faded-gray bg-paper-white px-3 py-1.5 font-codingo-sans text-[13px] font-bold text-charcoal transition-colors hover:border-charcoal"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
          {t("settings.profile")}
        </Link>
        <h1 className="font-codingo-sans text-[22px] font-bold leading-[1.2] text-charcoal">{t("settings.title")}</h1>
      </div>

      <div className="mb-6 flex items-center justify-between gap-4 rounded-[12px] border-2 border-faded-gray bg-paper-white p-4">
        <div>
          <p className="font-codingo-sans text-[15px] font-bold leading-[1.3] text-charcoal">{t("settings.language")}</p>
          <p className="font-codingo-sans text-[13px] leading-[1.3] text-pencil-gray">{t("settings.languageHint")}</p>
        </div>
        <LanguageToggle />
      </div>

      <SettingsForm user={user} />
    </div>
  );
}
