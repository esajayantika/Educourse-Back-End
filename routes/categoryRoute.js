import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateRequired } from "../utils/validate.js";
import { createCategory, getCategory, updateCategory, countCoursesByCategory, deleteCategory, getCategoryLookup } from "../services/courseService.js";

const router = Router();

// tampilkan semua category (untuk option create data course)
router.get(
  "/lookup",
  asyncHandler(async (req, res) => {
    const category = await getCategoryLookup();
    res.send(category);
  }),
);

// input category baru
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { category_name } = req.body;

    // validasi field yang wajib dikirim
    const errors = validateRequired({ category_name });

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    const category = await createCategory(category_name);
    res.status(201).send(category);
  }),
);

router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    // Cek id category ada
    const existing = await getCategory(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Category tidak ditemukan!" });
    }
    const { category_name } = req.body;

    // validasi field yang wajib dikirim
    const errors = validateRequired({ category_name });

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    const category = await updateCategory(req.params.id, { category_name });
    res.status(200).send(category);
  }),
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    // Cek id category ada
    const existing = await getCategory(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Category tidak ditemukan!" });
    }

    // cek apakah category masih nyangkut di courses
    const total = await countCoursesByCategory(req.params.id);

    if (total > 0) {
      return res.status(409).json({ message: "Category masih digunakan course, reassign course ke kategori lain" });
    }

    await deleteCategory(req.params.id);
    res.json({ message: "Category dihapus" });
  }),
);
export default router;
