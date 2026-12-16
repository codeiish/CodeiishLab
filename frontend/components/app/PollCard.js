"use client";

import { useEffect, useState } from "react";
import { Vote, Check } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function PollCard() {
  const { t } = useLocale();
  const [poll, setPoll] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [voting, setVoting] = useState(false);

  useEffect(() => {
    let alive = true;
    apiFetch("/api/polls/active")
      .then(({ ok, data }) => {
        if (!alive) return;
        setPoll(ok ? (data?.poll ?? null) : null);
      })
      .catch(() => {})
      .finally(() => alive && setLoaded(true));
    return () => {
      alive = false;
    };
  }, []);

  async function vote(optionId) {
    if (voting || !poll) return;
    setVoting(true);
    try {
      const { ok, data } = await apiFetch(`/api/polls/${poll.id}/vote`, {
        method: "POST",
        body: { optionId },
      });
      if (ok) setPoll(data.poll);
    } finally {
      setVoting(false);
    }
  }

  if (!loaded || !poll) return null;

  return (
    <div className="mt-4 rounded-[16px] border-2 border-spark-blue bg-paper-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-spark-blue text-paper-white">
          <Vote className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <h2 className="font-codingo-sans text-[15px] font-bold leading-[1.3] text-charcoal">{t("poll.title")}</h2>
      </div>
      <p className="mt-2 font-codingo-sans text-[14px] font-medium leading-[1.4] text-charcoal">{poll.question}</p>
      <div className="mt-3 flex flex-col gap-2">
        {poll.options.map((opt) => {
          const pct = poll.totalVotes ? Math.round((opt.votes / poll.totalVotes) * 100) : 0;
          const mine = poll.myVote === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => vote(opt.id)}
              disabled={voting}
              className={
                mine
                  ? "relative overflow-hidden rounded-[12px] border-2 border-eager-green bg-paper-white px-4 py-2.5 text-left font-codingo-sans text-[13px] font-bold text-charcoal disabled:opacity-80"
                  : "relative overflow-hidden rounded-[12px] border-2 border-faded-gray bg-paper-white px-4 py-2.5 text-left font-codingo-sans text-[13px] font-bold text-charcoal hover:border-spark-blue disabled:opacity-80"
              }
            >
              {poll.myVote ? (
                <span
                  className="absolute inset-y-0 left-0 bg-storybook-green"
                  style={{ width: `${pct}%` }}
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  {mine ? <Check className="h-3.5 w-3.5 text-eager-green" strokeWidth={2.6} aria-hidden="true" /> : null}
                  {opt.text}
                </span>
                {poll.myVote ? <span className="shrink-0 text-pencil-gray">{pct}%</span> : null}
              </span>
            </button>
          );
        })}
      </div>
      {poll.myVote ? (
        <p className="mt-2 font-codingo-sans text-[11px] font-medium text-pencil-gray">
          {t("poll.totalVotes").replace("{n}", poll.totalVotes)}
        </p>
      ) : null}
    </div>
  );
}
