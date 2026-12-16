export const LEAGUE_TIERS = ["Bronze", "Silver", "Gold", "Platinum", "Diamond"] as const;
export type LeagueTier = (typeof LEAGUE_TIERS)[number];

export const PROMOTE_COUNT = 5;
export const DEMOTE_COUNT = 5;

// ISO 8601 week key, e.g. "2026-W51" — a global, calendar-aligned week
// boundary so every user's cohort resets at the same instant instead of
// drifting per-account.
export function getWeekKey(date: Date = new Date()): string {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = (d.getUTCDay() + 6) % 7; // Monday = 0
  d.setUTCDate(d.getUTCDate() - dayNum + 3); // nearest Thursday
  const firstThursday = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
  const weekNum = 1 + Math.round(((d.getTime() - firstThursday.getTime()) / 86400000 - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNum).padStart(2, "0")}`;
}

// Monday 00:00 UTC that starts the current week — used to show a countdown.
export function getWeekEnd(date: Date = new Date()): Date {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = (d.getUTCDay() + 6) % 7; // Monday = 0
  d.setUTCDate(d.getUTCDate() - dayNum + 7); // next Monday
  return d;
}

export function nextLeague(league: LeagueTier): LeagueTier {
  const i = LEAGUE_TIERS.indexOf(league);
  return LEAGUE_TIERS[Math.min(i + 1, LEAGUE_TIERS.length - 1)];
}

export function prevLeague(league: LeagueTier): LeagueTier {
  const i = LEAGUE_TIERS.indexOf(league);
  return LEAGUE_TIERS[Math.max(i - 1, 0)];
}

interface LeagueUserDoc {
  _id: unknown;
  league: string;
  weeklyXp: number;
  weeklyXpWeek: string;
  save(): Promise<unknown>;
}

interface LeagueUserModel {
  countDocuments(filter: Record<string, unknown>): Promise<number>;
}

// If this user's week has rolled over, rank them against everyone currently
// in their league (an approximation — most peers roll over around the same
// moment too, since the week boundary is global), promote/demote, then
// start their new week at 0. No-op when the week hasn't changed yet.
export async function rolloverIfNeeded(user: LeagueUserDoc, UserModel: LeagueUserModel): Promise<boolean> {
  const currentWeek = getWeekKey();
  if (user.weeklyXpWeek === currentWeek) return false;

  const league = (user.league as LeagueTier) ?? "Bronze";
  if (user.weeklyXpWeek) {
    const total = await UserModel.countDocuments({ league });
    if (total > 0) {
      const higher = await UserModel.countDocuments({ league, weeklyXp: { $gt: user.weeklyXp ?? 0 } });
      const rank = higher + 1;
      if (rank <= PROMOTE_COUNT) {
        user.league = nextLeague(league);
      } else if (rank > total - DEMOTE_COUNT) {
        user.league = prevLeague(league);
      }
    }
  }

  user.weeklyXp = 0;
  user.weeklyXpWeek = currentWeek;
  await user.save();
  return true;
}
