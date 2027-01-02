import { Router } from "express";
import { getTutor, createTutor, updateTutor, softDeleteTutor, restoreTutor, getTutorLookup } from "../services/tutorService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateRequired, validateOptional } from "../utils/validate.js";
import { isAdmin, verifyToken } from "../middleware/auth.js";

const router = Router();

// tampilkan semua tutor (untuk option create data course)
router.get(
  "/lookup",
  verifyToken,
  isAdmin,
  asyncHandler(async (req, res) => {
    const tutor = await getTutorLookup();
    res.send(tutor);
  }),
);

// tampilkan tutor tertentu
router.get(
  "/:id",
  verifyToken,
  isAdmin,
  asyncHandler(async (req, res) => {
    const tutor = await getTutor(req.params.id);
    // Cek id tutor ada
    if (!tutor) {
      return res.status(404).json({ message: "Tutor tidak ditemukan!" });
    }
    res.send(tutor);
  }),
);

// input tutor baru
router.post(
  "/",
  verifyToken,
  isAdmin,
  asyncHandler(async (req, res) => {
    const { tutor_name, tutor_position, tutor_company, tutor_experience } = req.body;

    // validasi field yang wajib dikirim
    const errors = validateRequired({
      tutor_name,
      tutor_position,
      tutor_company,
      tutor_experience,
    });

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    const tutor = await createTutor(tutor_name, tutor_position, tutor_company, tutor_experience);
    res.status(201).send(tutor);
  }),
);

// edit data tutor
router.patch(
  "/:id",
  verifyToken,
  isAdmin,
  asyncHandler(async (req, res) => {
    // Cek id tutor ada
    const existing = await getTutor(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Tutor tidak ditemukan!" });
    }
    if (!existing.is_active) {
      return res.status(404).json({ message: "Tutor sudah nonaktif!" });
    }

    const { tutor_name, tutor_position, tutor_company, tutor_experience } = req.body;

    // validasi field yang dikirim (hanya dicek kalau ada)
    const errors = validateOptional({
      tutor_name,
      tutor_position,
      tutor_company,
      tutor_experience,
    });

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    // update setelah melewati pemeriksaan
    const tutor = await updateTutor(req.params.id, {
      tutor_name,
      tutor_position,
      tutor_company,
      tutor_experience,
    });

    res.send(tutor);
  }),
);

// soft delete dan restore data tutor
router.delete(
  "/:id",
  verifyToken,
  isAdmin,
  asyncHandler(async (req, res) => {
    // Cek id tutor ada
    const existing = await getTutor(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Tutor tidak ditemukan!" });
    }

    const tutor = await softDeleteTutor(req.params.id);
    if (!tutor) return res.status(404).json({ message: "Tutor gagal dinonaktifkan!" });
    return res.status(200).json({ message: "Tutor dinonaktifkan" });
  }),
);

router.post(
  "/restore/:id",
  verifyToken,
  isAdmin,
  asyncHandler(async (req, res) => {
    // Cek id tutor ada
    const existing = await getTutor(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Tutor tidak ditemukan!" });
    }

    const tutor = await restoreTutor(req.params.id);
    if (!tutor) return res.status(404).json({ message: "Tutor gagal diaktifkan!" });
    return res.status(200).json({ message: "Tutor diaktifkan" });
  }),
);

export default router;
