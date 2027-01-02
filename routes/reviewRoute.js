import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createReview } from "../services/reviewService.js";
import { getUser } from "../services/userService.js";
import { getCourse } from "../services/courseService.js";
import { validateRequiredNumber } from "../utils/validate.js";
import { isAdmin, verifyToken, IsThisYou } from "../middleware/auth.js";

const router = Router();

// input review baru
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { user_id, course_id, review_desc, review_score } = req.body;

    // validasi field yang wajib dikirim
    const errors = {
      ...validateRequiredNumber({ user_id, course_id, review_score }, { integer: true, min: 1 }),
    };

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    // rapikan nilai sebelum dipakai
    const userId = Number(user_id);
    const courseId = Number(course_id);
    const reviewScore = Number(review_score);

    // Cek id user dan id course ada
    const userExist = await getUser(userId);
    const courseExist = await getCourse(courseId);

    if (!userExist) {
      return res.status(404).json({ message: "User tidak ditemukan!" });
    }

    if (!courseExist) {
      return res.status(404).json({ message: "Course tidak ditemukan!" });
    }
    if (!courseExist.is_active) {
      return res.status(404).json({ message: "Course nonaktif!" });
    }

    const course = await createReview(userId, courseId, review_desc, reviewScore);
    res.status(201).send(course);
  }),
);

export default router;
