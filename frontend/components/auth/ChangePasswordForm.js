"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound } from "lucide-react";
import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiFetch } from "@/lib/api";

export function ChangePasswordForm() {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(ev) {
    ev.preventDefault();
    setError(null);
    if (newPassword.length < 6) {
      setError("At least 6 characters.");
      return;
    }
    if (newPassword !== confirm) {
      setError("Passwords don't match.");
      return;
    }
    setSubmitting(true);
    try {
      const { ok, data } = await apiFetch("/api/auth/change-password", {
        method: "PATCH",
        body: { newPassword },
      });
      if (!ok) {
        setError(data?.message ?? "Something went wrong.");
        return;
      }
      router.push(data.user?.onboardingCompleted ? "/app" : "/onboarding");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title={
        <span className="inline-flex items-center justify-center gap-2">
          <KeyRound className="h-6 w-6 text-eager-green" strokeWidth={2} aria-hidden="true" /> Set a new password
        </span>
      }
      description="An admin reset your password. Pick a new one to continue."
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="new-password">New password</Label>
          <Input
            id="new-password"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="confirm-password">Confirm password</Label>
          <Input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="••••••••"
          />
        </div>
        {error ? (
          <p role="alert" className="font-codingo-sans text-[13px] font-medium leading-[1.23] text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" variant="primary" disabled={submitting} className="w-full">
          {submitting ? "Saving…" : "Save and continue"}
        </Button>
      </form>
    </AuthCard>
  );
}
