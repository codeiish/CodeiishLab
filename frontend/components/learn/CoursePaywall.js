"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function CoursePaywall({ courseId, courseTitle, priceToman }) {
  const router = useRouter();
  const { t } = useLocale();
  const [buying, setBuying] = useState(false);
  const [error, setError] = useState(null);

  async function handleBuy() {
    setBuying(true);
    setError(null);
    try {
      const { ok, data } = await apiFetch(`/api/courses/${courseId}/purchase`, { method: "POST" });
      if (!ok) {
        setError(data?.message ?? t("paywall.error"));
        return;
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("paywall.error"));
    } finally {
      setBuying(false);
    }
  }

  const priceLabel = typeof priceToman === "number" ? priceToman.toLocaleString("en-US") : priceToman;

  return (
    <div className="flex flex-col items-center gap-5 rounded-[16px] border-2 border-[#ff9600] bg-paper-white p-6 text-center sm:p-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ff9600] text-paper-white">
        <CreditCard className="h-7 w-7" strokeWidth={2.2} aria-hidden="true" />
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff9600] px-3 py-1 font-codingo-sans text-[11px] font-black uppercase tracking-[0.05em] text-paper-white">
        <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
        {t("paywall.badge")}
      </span>
      <h1 className="font-codingo-sans text-[24px] font-bold leading-[1.2] text-charcoal">
        {t("paywall.title").replace("{course}", courseTitle ?? "")}
      </h1>
      <p className="max-w-[480px] font-codingo-sans text-[14px] font-medium leading-[1.5] text-charcoal">
        {t("paywall.body").replace("{course}", courseTitle ?? "")}
      </p>

      <div className="flex flex-col items-center gap-1 rounded-[12px] border-2 border-faded-gray bg-paper-white px-6 py-4">
        <p className="font-codingo-sans text-[28px] font-black leading-none text-charcoal">
          {t("paywall.price").replace("{price}", priceLabel)}
        </p>
        <p className="font-codingo-sans text-[12px] font-medium text-pencil-gray">{t("paywall.priceNote")}</p>
      </div>

      {error ? (
        <p role="alert" className="font-codingo-sans text-[13px] font-medium text-destructive">
          {error}
        </p>
      ) : null}

      <div className="flex w-full max-w-[360px] flex-col gap-3">
        <Button variant="primary" onClick={handleBuy} disabled={buying} className="w-full">
          {buying ? t("paywall.buying") : t("paywall.buy")}
        </Button>
        <Button variant="outline" className="w-full bg-paper-white" href="/app/learn">
          {t("paywall.backToPath")}
        </Button>
      </div>
    </div>
  );
}
