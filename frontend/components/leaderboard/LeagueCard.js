"use client";

import { useEffect, useState } from "react";
import { Shield, ArrowUp, ArrowDown, Clock } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useLocale } from "@/lib/i18n/LocaleContext";

const TIER_COLOR = {
  Bronze: { bg: "#cd7f32", text: "#fff" },
  Silver: { bg: "#9ca3af", text: "#fff" },
  Gold: { bg: "#ffd700", text: "#1a1a1a" },
  Platinum: { bg: "#60a5fa", text: "#fff" },
  Diamond: { bg: "#67e8f9", text: "#1a1a1a" },
};

function timeLeft(weekEndsAt) {
  const ms = new Date(weekEndsAt).getTime() - Date.now();
  if (ms <= 0) return { days: 0, hours: 0 };
  const hours = Math.floor(ms / (1000 * 60 * 60));
  return { days: Math.floor(hours / 24), hours: hours % 24 };
}

export function LeagueCard() {
  const { t } = useLocale();
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    apiFetch("/api/league")
      .then(({ ok, data }) => {
        if (alive && ok) setData(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!data) return null;

  const colors = TIER_COLOR[data.league] ?? TIER_COLOR.Bronze;
  const { days, hours } = timeLeft(data.weekEndsAt);

  return (
    <div className="mt-4 overflow-hidden rounded-[16px] border-2 border-faded-gray bg-paper-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]"
            style={{ backgroundColor: colors.bg, color: colors.text }}
          >
            <Shield className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <h2 className="font-codingo-sans text-[18px] font-black leading-none text-charcoal">
            {t("league.title").replace("{league}", t(`league.tier.${data.league}`))}
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-faded-gray/15 px-3 py-1.5 font-codingo-sans text-[12px] font-bold text-pencil-gray">
          <Clock className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          {days > 0 || hours > 0
            ? t("league.weekEnds").replace("{days}", days).replace("{hours}", hours)
            : t("league.weekEndsSoon")}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        {data.standings.map((s) => (
          <div
            key={s.id}
            className={
              s.isMe
                ? "flex items-center gap-3 rounded-[12px] border-2 border-eager-green bg-storybook-green/30 px-3 py-2"
                : "flex items-center gap-3 rounded-[12px] border-2 border-transparent px-3 py-2"
            }
          >
            <span className="w-6 shrink-0 text-center font-codingo-sans text-[13px] font-black text-pencil-gray">{s.rank}</span>
            <span className="min-w-0 flex-1 truncate font-codingo-sans text-[13px] font-bold text-charcoal">
              {s.isMe ? t("league.you") : s.name || s.username}
            </span>
            {s.zone === "promotion" ? (
              <ArrowUp className="h-3.5 w-3.5 shrink-0 text-eager-green" strokeWidth={2.6} aria-hidden="true" />
            ) : s.zone === "demotion" ? (
              <ArrowDown className="h-3.5 w-3.5 shrink-0 text-destructive" strokeWidth={2.6} aria-hidden="true" />
            ) : null}
            <span className="shrink-0 font-codingo-sans text-[12px] font-black text-pencil-gray">{s.weeklyXp} XP</span>
          </div>
        ))}
      </div>
    </div>
  );
}
