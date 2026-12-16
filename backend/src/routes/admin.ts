import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { User } from "../models/User.js";
import { Progress } from "../models/Progress.js";
import { Poll } from "../models/Poll.js";
import { requireAuth, requireAdmin, requireOwner, type AuthedRequest } from "../middleware/auth.js";
import { usernameSchema } from "../validators/auth.js";

const router = Router();

router.use(requireAuth, requireAdmin);

// A moderator may only act on plain learners — never another admin/owner.
function canManage(requesterRole: string, targetRole: string) {
  if (requesterRole === "owner") return true;
  return targetRole === "learner";
}

// GET /api/admin/users — every learner, ranked, with lesson-completion counts.
router.get("/users", async (req: AuthedRequest, res) => {
  const users = await User.find({})
    .select("username name email xp level streak badges hireFlag mission isAdmin role createdAt")
    .sort({ xp: -1, createdAt: 1 })
    .lean();

  const counts = await Progress.aggregate([
    { $match: { status: "completed" } },
    { $group: { _id: "$userId", lessonsCompleted: { $sum: 1 } } },
  ]);
  const countByUser = new Map(counts.map((c) => [String(c._id), c.lessonsCompleted]));
  const requesterRole = req.user?.role ?? "learner";

  res.json({
    viewerRole: requesterRole,
    users: users.map((u) => ({
      id: String(u._id),
      username: u.username,
      name: u.name,
      email: u.email,
      xp: u.xp,
      level: u.level,
      streak: u.streak?.count ?? 0,
      badges: u.badges?.length ?? 0,
      lessonsCompleted: countByUser.get(String(u._id)) ?? 0,
      hireFlag: Boolean(u.hireFlag),
      isAdmin: Boolean(u.isAdmin),
      role: u.role ?? "learner",
      mission: u.mission ?? null,
      joinedAt: u.createdAt,
      canManage: canManage(requesterRole, u.role ?? "learner"),
    })),
  });
});

const createAdminSchema = z.object({
  username: usernameSchema,
  email: z.string().trim().toLowerCase().email("Enter a valid email."),
  password: z.string().min(6, "At least 6 characters.").max(128),
});

// POST /api/admin/admins — owner-only: create a moderator account (lower
// access than the owner — cannot create other admins or reset admin passwords).
router.post("/admins", requireOwner, async (req, res) => {
  const parsed = createAdminSchema.safeParse(req.body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return res.status(400).json({ message: "Validation failed.", errors: fieldErrors });
  }
  const { username, email, password } = parsed.data;
  const existingUsername = await User.findOne({ username }).collation({ locale: "en", strength: 2 }).lean();
  if (existingUsername) return res.status(409).json({ message: "Username already taken." });
  const existingEmail = await User.findOne({ email }).collation({ locale: "en", strength: 2 }).lean();
  if (existingEmail) return res.status(409).json({ message: "Email already registered." });

  const hashed = await bcrypt.hash(password, 10);
  const doc = await User.create({
    username,
    email,
    password: hashed,
    name: username,
    role: "moderator",
    isAdmin: true,
    onboardingCompleted: true,
    language: "javascript",
  });
  res.status(201).json({ id: String(doc._id), username: doc.username, email: doc.email, role: doc.role });
});

const resetPasswordSchema = z.object({
  newPassword: z.string().min(6, "At least 6 characters.").max(128),
});

// PATCH /api/admin/users/:id/reset-password — set a new password for a user
// and force them to change it on next login. Moderators may only target
// plain learners; only the owner may reset another admin's password.
router.patch("/users/:id/reset-password", async (req: AuthedRequest, res) => {
  const parsed = resetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid password." });
  }
  const target = await User.findById(req.params.id);
  if (!target) return res.status(404).json({ message: "User not found." });
  if (!canManage(req.user?.role ?? "learner", target.role ?? "learner")) {
    return res.status(403).json({ message: "You cannot reset this user's password." });
  }
  target.password = await bcrypt.hash(parsed.data.newPassword, 10);
  target.mustChangePassword = true;
  await target.save();
  res.json({ ok: true });
});

const missionSchema = z.object({
  text: z.string().trim().min(1, "Mission text is required.").max(280, "At most 280 characters."),
});

// PATCH /api/admin/users/:id/mission — assign (or clear with empty text omitted) a mission.
router.patch("/users/:id/mission", async (req, res) => {
  const parsed = missionSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid mission." });
  }
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { mission: { text: parsed.data.text, assignedAt: new Date() } },
    { new: true },
  ).lean();
  if (!user) return res.status(404).json({ message: "User not found." });
  res.json({ mission: user.mission });
});

// DELETE /api/admin/users/:id/mission — clear the assigned mission.
router.delete("/users/:id/mission", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { mission: null }, { new: true }).lean();
  if (!user) return res.status(404).json({ message: "User not found." });
  res.json({ mission: null });
});

// PATCH /api/admin/users/:id/hire-flag — toggle the "consider for hiring" flag.
router.patch("/users/:id/hire-flag", async (req, res) => {
  const value = Boolean(req.body?.value);
  const user = await User.findByIdAndUpdate(req.params.id, { hireFlag: value }, { new: true }).lean();
  if (!user) return res.status(404).json({ message: "User not found." });
  res.json({ hireFlag: Boolean(user.hireFlag) });
});

const createPollSchema = z.object({
  question: z.string().trim().min(3).max(200),
  options: z.array(z.string().trim().min(1).max(140)).min(2).max(6),
});

// POST /api/admin/polls — create a poll ("what should we add next?"); closes
// any other active poll first, so only one is live at a time.
router.post("/polls", async (req, res) => {
  const parsed = createPollSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid poll." });
  }
  await Poll.updateMany({ active: true }, { active: false });
  const poll = await Poll.create({
    question: parsed.data.question,
    options: parsed.data.options.map((text) => ({ text, voterIds: [] })),
    active: true,
  });
  res.status(201).json({ poll });
});

// GET /api/admin/polls — all polls, newest first, with vote counts.
router.get("/polls", async (_req, res) => {
  const polls = await Poll.find({}).sort({ createdAt: -1 }).lean();
  const result = polls.map((p) => ({
    id: String(p._id),
    question: p.question,
    active: p.active,
    createdAt: p.createdAt,
    options: p.options.map((o) => ({ id: String(o._id), text: o.text, votes: o.voterIds.length })),
    totalVotes: p.options.reduce((sum, o) => sum + o.voterIds.length, 0),
  }));
  res.json({ polls: result });
});

// PATCH /api/admin/polls/:id/close — stop accepting votes.
router.patch("/polls/:id/close", async (req, res) => {
  const poll = await Poll.findByIdAndUpdate(req.params.id, { active: false }, { new: true }).lean();
  if (!poll) return res.status(404).json({ message: "Poll not found." });
  res.json({ ok: true });
});

export default router;
