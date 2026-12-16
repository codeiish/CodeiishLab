"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Flame, Zap, Star, Briefcase, Send, X, KeyRound, UserPlus } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { AdminPolls } from "@/components/admin/AdminPolls";

export function AdminClient({ admin }) {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);
  const [missionDraft, setMissionDraft] = useState({});
  const [resetDraft, setResetDraft] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({ username: "", email: "", password: "" });
  const [createError, setCreateError] = useState(null);
  const [createBusy, setCreateBusy] = useState(false);

  const isOwner = admin?.role === "owner";

  async function load() {
    const { ok, data } = await apiFetch("/api/admin/users");
    if (!ok) {
      setError(data?.message ?? "Failed to load users.");
      return;
    }
    setUsers(data.users);
  }

  useEffect(() => {
    load();
  }, []);

  async function createAdmin(ev) {
    ev.preventDefault();
    setCreateError(null);
    setCreateBusy(true);
    const { ok, data } = await apiFetch("/api/admin/admins", { method: "POST", body: createForm });
    if (!ok) {
      setCreateError(data?.message ?? "Failed to create admin.");
      setCreateBusy(false);
      return;
    }
    setCreateForm({ username: "", email: "", password: "" });
    setShowCreate(false);
    setCreateBusy(false);
    await load();
  }

  async function resetPassword(id) {
    const newPassword = (resetDraft[id] ?? "").trim();
    if (newPassword.length < 6) return;
    setBusyId(id);
    const { ok, data } = await apiFetch(`/api/admin/users/${id}/reset-password`, { method: "PATCH", body: { newPassword } });
    if (ok) setResetDraft((d) => ({ ...d, [id]: "" }));
    else setError(data?.message ?? "Failed to reset password.");
    setBusyId(null);
  }

  async function assignMission(id) {
    const text = (missionDraft[id] ?? "").trim();
    if (!text) return;
    setBusyId(id);
    const { ok } = await apiFetch(`/api/admin/users/${id}/mission`, { method: "PATCH", body: { text } });
    if (ok) {
      setMissionDraft((d) => ({ ...d, [id]: "" }));
      await load();
    }
    setBusyId(null);
  }

  async function clearMission(id) {
    setBusyId(id);
    const { ok } = await apiFetch(`/api/admin/users/${id}/mission`, { method: "DELETE" });
    if (ok) await load();
    setBusyId(null);
  }

  async function toggleHire(id, value) {
    setBusyId(id);
    const { ok } = await apiFetch(`/api/admin/users/${id}/hire-flag`, { method: "PATCH", body: { value } });
    if (ok) await load();
    setBusyId(null);
  }

  return (
    <div className="min-h-screen bg-paper-white px-4 py-8 font-codingo-sans text-charcoal sm:px-8">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-eager-green" strokeWidth={2} aria-hidden="true" />
            <h1 className="text-[22px] font-black">Admin panel</h1>
          </div>
          <div className="flex items-center gap-4">
            {isOwner ? (
              <button
                type="button"
                onClick={() => setShowCreate((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-eager-green px-3 py-1.5 text-[13px] font-bold text-eager-green hover:bg-eager-green/10"
              >
                <UserPlus className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> New admin
              </button>
            ) : null}
            <Link href="/app" className="inline-flex items-center gap-1.5 text-[13px] font-bold text-pencil-gray hover:text-charcoal">
              <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Back to app
            </Link>
          </div>
        </div>

        {isOwner && showCreate ? (
          <form onSubmit={createAdmin} className="mb-6 flex flex-wrap items-end gap-3 rounded-[12px] border-2 border-eager-green bg-storybook-green/20 p-4">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-bold text-pencil-gray">Username</label>
              <input
                required
                value={createForm.username}
                onChange={(e) => setCreateForm((f) => ({ ...f, username: e.target.value }))}
                className="w-[160px] rounded-[8px] border-2 border-faded-gray bg-paper-white px-2 py-1.5 text-[13px] outline-none focus:border-spark-blue"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-bold text-pencil-gray">Email</label>
              <input
                required
                type="email"
                value={createForm.email}
                onChange={(e) => setCreateForm((f) => ({ ...f, email: e.target.value }))}
                className="w-[220px] rounded-[8px] border-2 border-faded-gray bg-paper-white px-2 py-1.5 text-[13px] outline-none focus:border-spark-blue"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-bold text-pencil-gray">Password</label>
              <input
                required
                type="password"
                value={createForm.password}
                onChange={(e) => setCreateForm((f) => ({ ...f, password: e.target.value }))}
                className="w-[160px] rounded-[8px] border-2 border-faded-gray bg-paper-white px-2 py-1.5 text-[13px] outline-none focus:border-spark-blue"
              />
            </div>
            <button type="submit" disabled={createBusy} className="rounded-[10px] bg-eager-green px-4 py-1.5 text-[13px] font-bold text-paper-white disabled:opacity-50">
              {createBusy ? "Creating…" : "Create moderator"}
            </button>
            {createError ? <p className="w-full text-[12px] font-medium text-destructive">{createError}</p> : null}
            <p className="w-full text-[11px] text-pencil-gray">New admins are created as moderators — lower access than yours. They can't create other admins or reset an admin's password.</p>
          </form>
        ) : null}

        {error ? (
          <p className="rounded-[12px] border-2 border-destructive/30 bg-destructive/10 px-4 py-3 text-[13px] font-medium text-destructive">{error}</p>
        ) : null}

        {!users && !error ? <p className="text-[14px] text-pencil-gray">Loading learners…</p> : null}

        {users ? (
          <div className="overflow-x-auto rounded-[12px] border-2 border-faded-gray">
            <table className="w-full min-w-[820px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b-2 border-faded-gray bg-storybook-green/40">
                  <th className="px-4 py-3 font-bold">Learner</th>
                  <th className="px-4 py-3 font-bold">XP</th>
                  <th className="px-4 py-3 font-bold">Streak</th>
                  <th className="px-4 py-3 font-bold">Lessons</th>
                  <th className="px-4 py-3 font-bold">Mission</th>
                  <th className="px-4 py-3 font-bold">Hire?</th>
                  <th className="px-4 py-3 font-bold">Password</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-faded-gray/60 align-top">
                    <td className="px-4 py-3">
                      <p className="font-bold">{u.name}</p>
                      <p className="text-pencil-gray">@{u.username}</p>
                      {u.role === "owner" ? (
                        <span className="mt-1 inline-block rounded-full bg-eager-green/20 px-2 py-0.5 text-[10px] font-bold uppercase text-eager-green">Owner</span>
                      ) : u.role === "moderator" ? (
                        <span className="mt-1 inline-block rounded-full bg-spark-blue/20 px-2 py-0.5 text-[10px] font-bold uppercase text-spark-blue">Moderator</span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1"><Zap className="h-3.5 w-3.5 text-amber-500" strokeWidth={2} aria-hidden="true" />{u.xp}</span>
                      <p className="mt-0.5 text-pencil-gray">Lv {u.level}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1"><Flame className="h-3.5 w-3.5 text-orange-500" strokeWidth={2} aria-hidden="true" />{u.streak}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 text-spark-blue" strokeWidth={2} aria-hidden="true" />{u.lessonsCompleted}</span>
                    </td>
                    <td className="px-4 py-3 min-w-[220px]">
                      {u.mission?.text ? (
                        <div className="flex items-start gap-2">
                          <p className="flex-1 rounded-[8px] bg-storybook-green/30 px-2 py-1 text-[12px]">{u.mission.text}</p>
                          <button
                            type="button"
                            disabled={busyId === u.id}
                            onClick={() => clearMission(u.id)}
                            aria-label="Clear mission"
                            className="rounded-full p-1 text-pencil-gray hover:bg-faded-gray/40 hover:text-charcoal"
                          >
                            <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <input
                            value={missionDraft[u.id] ?? ""}
                            onChange={(e) => setMissionDraft((d) => ({ ...d, [u.id]: e.target.value }))}
                            placeholder="e.g. Finish unit 3 by Friday"
                            className="w-full rounded-[8px] border-2 border-faded-gray bg-paper-white px-2 py-1 text-[12px] outline-none focus:border-spark-blue"
                          />
                          <button
                            type="button"
                            disabled={busyId === u.id || !(missionDraft[u.id] ?? "").trim()}
                            onClick={() => assignMission(u.id)}
                            aria-label="Assign mission"
                            className="rounded-full bg-eager-green p-1.5 text-paper-white disabled:opacity-40"
                          >
                            <Send className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={busyId === u.id}
                        onClick={() => toggleHire(u.id, !u.hireFlag)}
                        className={
                          u.hireFlag
                            ? "inline-flex items-center gap-1.5 rounded-full bg-eager-green px-3 py-1.5 text-[12px] font-bold text-paper-white"
                            : "inline-flex items-center gap-1.5 rounded-full border-2 border-faded-gray px-3 py-1.5 text-[12px] font-bold text-pencil-gray hover:border-charcoal hover:text-charcoal"
                        }
                      >
                        <Briefcase className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        {u.hireFlag ? "Flagged" : "Flag"}
                      </button>
                    </td>
                    <td className="px-4 py-3 min-w-[200px]">
                      {u.canManage ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={resetDraft[u.id] ?? ""}
                            onChange={(e) => setResetDraft((d) => ({ ...d, [u.id]: e.target.value }))}
                            placeholder="New password"
                            className="w-full rounded-[8px] border-2 border-faded-gray bg-paper-white px-2 py-1 text-[12px] outline-none focus:border-spark-blue"
                          />
                          <button
                            type="button"
                            disabled={busyId === u.id || (resetDraft[u.id] ?? "").trim().length < 6}
                            onClick={() => resetPassword(u.id)}
                            aria-label="Reset password"
                            title="Sets a new password and forces a change on next login"
                            className="rounded-full bg-charcoal p-1.5 text-paper-white disabled:opacity-40"
                          >
                            <KeyRound className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-pencil-gray">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        <AdminPolls />
      </div>
    </div>
  );
}
