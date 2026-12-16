import { Router } from "express";
import { Lesson } from "../models/Lesson.js";
import { Exercise } from "../models/Exercise.js";
import { Unit } from "../models/Unit.js";
import { Course } from "../models/Course.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { FREE_LESSONS_PER_COURSE, COURSE_PRICE_TOMAN } from "../lib/pricing.js";
import { getLocale, localizeLesson, localizeExercise } from "../lib/locale.js";

const router = Router();

// GET /api/lessons/:id — lesson with exercises (ordered), auth required to hide solutions later
router.get("/:id", requireAuth, async (req: AuthedRequest, res) => {
  const { id } = req.params;
  const locale = getLocale(req);
  const lesson = await Lesson.findById(id).lean();
  if (!lesson) return res.status(404).json({ message: "Lesson not found." });

  const unit = await Unit.findById(lesson.unitId).lean();
  if (unit) {
    const course = await Course.findById(unit.courseId).lean();
    const alreadyPurchased = (req.user?.purchasedCourses ?? []).includes(String(unit.courseId));
    if (course && !req.user?.isAdmin && !alreadyPurchased) {
      const units = await Unit.find({ courseId: course._id }).sort({ order: 1 }).lean();
      const lessonsInOrder = (
        await Promise.all(units.map((u) => Lesson.find({ unitId: u._id }).sort({ order: 1 }).lean()))
      ).flat();
      const lessonIndex = lessonsInOrder.findIndex((l) => String(l._id) === String(lesson._id));
      if (lessonIndex >= FREE_LESSONS_PER_COURSE) {
        return res.status(402).json({
          message: "This lesson requires buying the course.",
          paywall: true,
          courseId: String(course._id),
          courseTitle: locale === "fa" ? course.titleFa || course.title : course.title,
          priceToman: COURSE_PRICE_TOMAN,
        });
      }
    }
  }

  const exercises = await Exercise.find({ lessonId: lesson._id }).sort({ order: 1 }).lean();
  // For MVP we send full exercise including solution — frontend will use it for instant feedback
  // Later we can strip solution and verify server-side before awarding XP
  return res.json({
    lesson: localizeLesson(lesson, locale),
    exercises: exercises.map((e) => localizeExercise(e, locale)),
  });
});

export default router;
