import { Router } from "express";
import { getTutor, createTutor, updateTutor } from "../services/tutorService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

// tampilkan tutor tertentu
router.get(
  "/:id",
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
  asyncHandler(async (req, res) => {
    const { tutor_name, tutor_position, tutor_company, tutor_experience } = req.body;
    const errors = {};

    // validasi field yang wajib dikirim

    const requiredFields = { tutor_name, tutor_position, tutor_company, tutor_experience };

    for (const [field, value] of Object.entries(requiredFields)) {
      if (value === undefined || typeof value !== "string" || value.trim() === "") {
        errors[field] = `${field} tidak boleh kosong!`;
      }
    }

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    const tutor = await createTutor(tutor_name, tutor_position, tutor_company, tutor_experience);
    res.status(201).send(tutor);
  }),
);

// edit data user
router.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    // Cek id tutor ada
    const existing = await getTutor(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Tutor tidak ditemukan!" });
    }

    // validasi field yang dikirim
    const { tutor_name, tutor_position, tutor_company, tutor_experience } = req.body;
    const errors = {};

    const requiredFields = { tutor_name, tutor_position, tutor_company, tutor_experience };

    for (const [field, value] of Object.entries(requiredFields)) {
      if (value !== undefined) {
        if (typeof value !== "string" || value.trim() === "") {
          errors[field] = `${field} tidak boleh kosong!`;
        }
      }
    }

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

export default router;
