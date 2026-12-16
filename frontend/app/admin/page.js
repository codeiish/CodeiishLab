import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AdminClient } from "@/components/admin/AdminClient";

export const metadata = {
  title: { absolute: "Admin — CodeiishLabs" },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.mustChangePassword) redirect("/change-password");
  if (!user.isAdmin) redirect("/app");

  return <AdminClient admin={user} />;
}
