import { Router } from "express";
import { Course } from "../models/Course.js";
import { Unit } from "../models/Unit.js";
import { Lesson } from "../models/Lesson.js";
import { User } from "../models/User.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { FREE_LESSONS_PER_COURSE, COURSE_PRICE_TOMAN } from "../lib/pricing.js";
import { getLocale, localizeLesson } from "../lib/locale.js";

const router = Router();

// GET /api/courses — list courses with unit/lesson counts
router.get("/", async (req, res) => {
  const locale = getLocale(req);
  const courses = await Course.find().sort({ order: 1 }).lean();
  const result = [];
  for (const c of courses) {
    const units = await Unit.find({ courseId: c._id }).sort({ order: 1 }).lean();
    const unitsWithLessons = [];
    for (const u of units) {
      const lessons = await Lesson.find({ unitId: u._id }).sort({ order: 1 }).lean();
      unitsWithLessons.push({ ...localizeLesson(u, locale), lessons: lessons.map((l) => localizeLesson(l, locale)) });
    }
    result.push({
      ...localizeLesson(c, locale),
      units: unitsWithLessons,
      freeLessons: FREE_LESSONS_PER_COURSE,
      priceToman: COURSE_PRICE_TOMAN,
    });
  }
  return res.json({ courses: result });
});

// POST /api/courses/:courseId/purchase — unlock this one course for the
// current user. Placeholder for a real payment gateway (e.g. Zarinpal):
// marks the purchase as complete immediately, no money actually moves yet.
router.post("/:courseId/purchase", requireAuth, async (req: AuthedRequest, res) => {
  const { courseId } = req.params;
  const course = await Course.findById(courseId).lean();
  if (!course) return res.status(404).json({ message: "Course not found." });
  const userId = req.userId;
  await User.findByIdAndUpdate(userId, { $addToSet: { purchasedCourses: course._id } });
  return res.json({ ok: true, courseId: String(course._id), courseTitle: course.title });
});

// GET /api/courses/:courseId/units — alt
router.get("/:courseId/units", async (req, res) => {
  const { courseId } = req.params;
  const locale = getLocale(req);
  const units = await Unit.find({ courseId }).sort({ order: 1 }).lean();
  const withLessons = [];
  for (const u of units) {
    const lessons = await Lesson.find({ unitId: u._id }).sort({ order: 1 }).lean();
    withLessons.push({ ...localizeLesson(u, locale), lessons: lessons.map((l) => localizeLesson(l, locale)) });
  }
  return res.json({ units: withLessons });
});

export default router;
