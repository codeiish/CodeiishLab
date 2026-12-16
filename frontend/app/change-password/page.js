import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ChangePasswordForm } from "@/components/auth/ChangePasswordForm";

export const metadata = {
  title: { absolute: "Change password — CodeiishLabs" },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ChangePasswordPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.mustChangePassword) redirect(user.onboardingCompleted ? "/app" : "/onboarding");

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper-white px-4 py-12">
      <ChangePasswordForm />
    </div>
  );
}
