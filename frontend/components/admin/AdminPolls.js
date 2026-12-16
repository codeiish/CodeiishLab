"use client";

import { useEffect, useState } from "react";
import { Vote, Plus, X } from "lucide-react";
import { apiFetch } from "@/lib/api";

export function AdminPolls() {
  const [polls, setPolls] = useState(null);
  const [error, setError] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [createError, setCreateError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    const { ok, data } = await apiFetch("/api/admin/polls");
    if (ok) setPolls(data.polls);
  }

  useEffect(() => {
    load();
  }, []);

  function updateOption(i, value) {
    setOptions((opts) => opts.map((o, idx) => (idx === i ? value : o)));
  }

  function addOption() {
    if (options.length < 6) setOptions((opts) => [...opts, ""]);
  }

  function removeOption(i) {
    if (options.length > 2) setOptions((opts) => opts.filter((_, idx) => idx !== i));
  }

  async function createPoll(ev) {
    ev.preventDefault();
    setCreateError(null);
    const cleanOptions = options.map((o) => o.trim()).filter(Boolean);
    if (question.trim().length < 3 || cleanOptions.length < 2) {
      setCreateError("Add a question and at least two options.");
      return;
    }
    setBusy(true);
    const { ok, data } = await apiFetch("/api/admin/polls", {
      method: "POST",
      body: { question: question.trim(), options: cleanOptions },
    });
    setBusy(false);
    if (!ok) {
      setCreateError(data?.message ?? "Failed to create poll.");
      return;
    }
    setQuestion("");
    setOptions(["", ""]);
    setShowCreate(false);
    load();
  }

  async function closePoll(id) {
    await apiFetch(`/api/admin/polls/${id}/close`, { method: "PATCH" });
    load();
  }

  if (error) return null;

  return (
    <div className="mt-6 rounded-[16px] border-2 border-faded-gray bg-paper-white p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-[16px] font-black text-charcoal">
          <Vote className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" /> Polls — what to add next
        </h2>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-faded-gray bg-paper-white px-3 py-1.5 text-[12px] font-bold text-charcoal hover:border-charcoal"
        >
          {showCreate ? <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />}
          {showCreate ? "Cancel" : "New poll"}
        </button>
      </div>

      {showCreate ? (
        <form onSubmit={createPoll} className="mt-3 flex flex-col gap-2 rounded-[12px] border-2 border-faded-gray/60 bg-faded-gray/5 p-3">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What should we add next?"
            className="rounded-[10px] border-2 border-faded-gray bg-paper-white px-3 py-2 text-[13px]"
          />
          {options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                placeholder={`Option ${i + 1}`}
                className="flex-1 rounded-[10px] border-2 border-faded-gray bg-paper-white px-3 py-2 text-[13px]"
              />
              {options.length > 2 ? (
                <button type="button" onClick={() => removeOption(i)} className="text-pencil-gray hover:text-destructive">
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ))}
          {options.length < 6 ? (
            <button type="button" onClick={addOption} className="self-start text-[12px] font-bold text-spark-blue hover:underline">
              + Add option
            </button>
          ) : null}
          {createError ? <p className="text-[12px] text-destructive">{createError}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="mt-1 rounded-[10px] border-2 border-eager-green bg-eager-green px-4 py-2 text-[13px] font-bold text-paper-white disabled:opacity-60"
          >
            {busy ? "Creating…" : "Publish poll"}
          </button>
          <p className="text-[11px] text-pencil-gray">Publishing closes any other active poll — only one runs at a time.</p>
        </form>
      ) : null}

      <div className="mt-4 flex flex-col gap-3">
        {polls === null ? (
          <p className="text-[13px] text-pencil-gray">Loading…</p>
        ) : polls.length === 0 ? (
          <p className="text-[13px] text-pencil-gray">No polls yet.</p>
        ) : (
          polls.map((p) => (
            <div key={p.id} className={`rounded-[12px] border-2 p-3 ${p.active ? "border-spark-blue bg-[#e6f4ff]/40" : "border-faded-gray bg-faded-gray/5"}`}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13px] font-bold text-charcoal">
                  {p.question} {p.active ? <span className="ml-1 rounded-full bg-spark-blue px-2 py-0.5 text-[10px] font-black uppercase text-paper-white">Live</span> : null}
                </p>
                {p.active ? (
                  <button type="button" onClick={() => closePoll(p.id)} className="shrink-0 text-[11px] font-bold text-pencil-gray hover:text-destructive">
                    Close
                  </button>
                ) : null}
              </div>
              <div className="mt-2 flex flex-col gap-1">
                {p.options.map((o) => {
                  const pct = p.totalVotes ? Math.round((o.votes / p.totalVotes) * 100) : 0;
                  return (
                    <div key={o.id} className="flex items-center gap-2 text-[12px]">
                      <span className="w-24 shrink-0 truncate text-charcoal">{o.text}</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-faded-gray/20">
                        <div className="h-full rounded-full bg-eager-green" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-16 shrink-0 text-right text-pencil-gray">{o.votes} ({pct}%)</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-1 text-[11px] text-pencil-gray">{p.totalVotes} total votes</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
