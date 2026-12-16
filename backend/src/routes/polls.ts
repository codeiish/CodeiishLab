import { Router } from "express";
import { Poll } from "../models/Poll.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";

const router = Router();

function toPublicPoll(poll: any, userId: string) {
  return {
    id: String(poll._id),
    question: poll.question,
    options: poll.options.map((o: any) => ({ id: String(o._id), text: o.text, votes: o.voterIds.length })),
    totalVotes: poll.options.reduce((sum: number, o: any) => sum + o.voterIds.length, 0),
    myVote: poll.options.find((o: any) => o.voterIds.some((v: any) => String(v) === userId))?._id?.toString() ?? null,
  };
}

// GET /api/polls/active — the current poll (what lesson topic to add next), or null.
router.get("/active", requireAuth, async (req: AuthedRequest, res) => {
  const poll = await Poll.findOne({ active: true }).sort({ createdAt: -1 }).lean();
  if (!poll) return res.json({ poll: null });
  return res.json({ poll: toPublicPoll(poll, req.userId!) });
});

// POST /api/polls/:id/vote — one vote per user, switching option moves it
// (pulls from every option first, then pushes into the chosen one).
router.post("/:id/vote", requireAuth, async (req: AuthedRequest, res) => {
  const { id } = req.params;
  const { optionId } = req.body ?? {};
  if (!optionId) return res.status(400).json({ message: "optionId is required." });

  const poll = await Poll.findById(id);
  if (!poll || !poll.active) return res.status(404).json({ message: "Poll not found or closed." });
  const option = poll.options.id(optionId);
  if (!option) return res.status(404).json({ message: "Option not found." });

  const userId = req.userId!;
  for (const o of poll.options) {
    o.voterIds = o.voterIds.filter((v) => String(v) !== userId) as typeof o.voterIds;
  }
  option.voterIds.push(userId as any);
  await poll.save();

  return res.json({ poll: toPublicPoll(poll.toObject(), userId) });
});

export default router;
