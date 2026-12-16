import { AuthCard } from "@/components/auth/AuthCard";
import { LoginForm } from "@/components/auth/LoginForm";
import { getServerLocale } from "@/lib/i18n/getServerLocale";
import { translate } from "@/lib/i18n/translations";

export const metadata = {
  title: { absolute: "Log in — CodeiishLabs" },
  description: "Log in to CodeiishLabs and keep your streak going.",
};

export default async function LoginPage() {
  const locale = await getServerLocale();
  const t = (key) => translate(locale, key);
  return (
    <AuthCard title={t("auth.login.title")} description={t("auth.login.subtitle")}>
      <LoginForm />
    </AuthCard>
  );
}
