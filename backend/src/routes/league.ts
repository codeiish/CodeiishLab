import { Router } from "express";
import { User } from "../models/User.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { rolloverIfNeeded, getWeekEnd, PROMOTE_COUNT, DEMOTE_COUNT, LEAGUE_TIERS } from "../lib/leagues.js";

const router = Router();

// GET /api/league — the requester's current league cohort, ranked by weekly XP.
router.get("/", requireAuth, async (req: AuthedRequest, res) => {
  const userId = req.userId as string;
  const me = await User.findById(userId);
  if (!me) return res.status(404).json({ message: "User not found." });

  await rolloverIfNeeded(me, User);

  const cohort = await User.find({ league: me.league })
    .sort({ weeklyXp: -1, createdAt: 1 })
    .select("username name avatar weeklyXp xp level")
    .lean();

  const total = cohort.length;
  const standings = cohort.map((u, i) => {
    const rank = i + 1;
    return {
      rank,
      id: String(u._id),
      username: u.username,
      name: u.name,
      avatar: u.avatar ?? null,
      weeklyXp: u.weeklyXp ?? 0,
      isMe: String(u._id) === String(me._id),
      zone: rank <= PROMOTE_COUNT && me.league !== LEAGUE_TIERS[LEAGUE_TIERS.length - 1]
        ? "promotion"
        : rank > total - DEMOTE_COUNT && me.league !== LEAGUE_TIERS[0]
          ? "demotion"
          : "safe",
    };
  });

  return res.json({
    league: me.league,
    tiers: LEAGUE_TIERS,
    weekEndsAt: getWeekEnd(),
    standings,
  });
});

export default router;
