import { AuthCard } from "@/components/auth/AuthCard";
import { SignupForm } from "@/components/auth/SignupForm";
import { getServerLocale } from "@/lib/i18n/getServerLocale";
import { translate } from "@/lib/i18n/translations";

export const metadata = {
  title: { absolute: "Sign up — CodeiishLabs" },
  description: "Create your CodeiishLabs account — free, fun, together.",
};

export default async function SignupPage() {
  const locale = await getServerLocale();
  const t = (key) => translate(locale, key);
  return (
    <AuthCard title={t("auth.signup.title")} description={t("auth.signup.subtitle")}>
      <SignupForm />
    </AuthCard>
  );
}
