import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateRequired, validateOptional, validateRequiredNumber, validateOptionalNumber } from "../utils/validate.js";
import { createCourse, getCategory, getCourses, getDetailCourse, getCourse, updateCourse, softDeleteCourse, restoreCourse } from "../services/courseService.js";
import { getTutor } from "../services/tutorService.js";

const router = Router();

// tampilkan list courses
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const courses = await getCourses();
    res.send(courses);
  }),
);

// tampilkan detail course
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const course = await getDetailCourse(req.params.id);
    // Cek id course ada
    if (!course) {
      return res.status(404).json({ message: "Course tidak ditemukan!" });
    }
    res.send(course);
  }),
);

// tambah data course
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { tutor_id, category_id, course_name, course_desc, price_original, discount_amount } = req.body;

    // validasi field wajib & tipe data, course_desc & discount_amount boleh kosong
    const errors = {
      ...validateRequired({ course_name }),
      ...validateRequiredNumber({ tutor_id, category_id }, { integer: true, min: 1 }),
      ...validateRequiredNumber({ price_original }, { min: 0 }),
      ...validateOptionalNumber({ discount_amount }, { min: 0 }),
    };

    // discount tidak boleh lebih besar dari harga asli
    if (!errors.price_original && !errors.discount_amount) {
      const discount = Number(discount_amount);
      if (discount_amount !== undefined && discount_amount !== null && discount_amount !== "" && discount > Number(price_original)) {
        errors.discount_amount = "discount_amount tidak boleh lebih besar dari price_original!";
      }
    }

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    // rapikan nilai sebelum dipakai
    const tutorId = Number(tutor_id);
    const categoryId = Number(category_id);
    const price = Number(price_original);
    const discount = discount_amount === undefined || discount_amount === "" ? 0 : Number(discount_amount);

    // Cek id tutor dan id category ada
    const tutorExist = await getTutor(tutorId);
    const categoryExist = await getCategory(categoryId);

    if (!tutorExist) {
      return res.status(404).json({ message: "Tutor tidak ditemukan!" });
    }
    if (!tutorExist.is_active) {
      return res.status(404).json({ message: "Tutor sudah nonaktif!" });
    }
    if (!categoryExist) {
      return res.status(404).json({ message: "Category tidak ditemukan!" });
    }

    const course = await createCourse(tutorId, categoryId, course_name, course_desc, price, discount);
    res.status(201).send(course);
  }),
);

// edit data course
router.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    // Cek id course ada
    const existing = await getCourse(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Kelas tidak ditemukan!" });
    }
    if (!existing.is_active) {
      return res.status(404).json({ message: "Kelas sudah nonaktif!" });
    }

    const { tutor_id, category_id, course_name, course_desc, price_original, discount_amount } = req.body;

    // validasi field yang dikirim (hanya dicek kalau ada)
    const errors = {
      ...validateOptional({ course_name }),
      ...validateOptionalNumber({ tutor_id, category_id }, { integer: true, min: 1 }),
      ...validateOptionalNumber({ price_original }, { min: 0 }),
      ...validateOptionalNumber({ discount_amount }, { min: 0 }),
    };

    // kosong ("" / null) artinya tidak diubah, jadi jangan diteruskan ke service
    const tutorId = tutor_id === "" || tutor_id === null ? undefined : tutor_id;
    const categoryId = category_id === "" || category_id === null ? undefined : category_id;
    const price = price_original === "" || price_original === null ? undefined : price_original;
    const discount = discount_amount === "" || discount_amount === null ? undefined : discount_amount;

    // discount tidak boleh lebih besar dari harga asli
    // kalau salah satu tidak dikirim, bandingkan dengan nilai lama di database
    if (!errors.price_original && !errors.discount_amount) {
      const finalPrice = price !== undefined ? Number(price) : Number(existing.price_original);
      const finalDiscount = discount !== undefined ? Number(discount) : Number(existing.discount_amount);

      if ((price !== undefined || discount !== undefined) && finalDiscount > finalPrice) {
        errors.discount_amount = "discount_amount tidak boleh lebih besar dari price_original!";
      }
    }

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    // Cek id tutor dan id category ada
    if (tutorId !== undefined) {
      const tutorExist = await getTutor(tutorId);

      if (!tutorExist) {
        return res.status(404).json({ message: "Tutor tidak ditemukan!" });
      }
      if (!tutorExist.is_active) {
        return res.status(404).json({ message: "Tutor sudah nonaktif!" });
      }
    }

    if (categoryId !== undefined) {
      const categoryExist = await getCategory(categoryId);

      if (!categoryExist) {
        return res.status(404).json({ message: "Category tidak ditemukan!" });
      }
    }

    // update setelah melewati pemeriksaan
    const course = await updateCourse(req.params.id, {
      tutor_id: tutorId,
      category_id: categoryId,
      course_name,
      course_desc,
      price_original: price,
      discount_amount: discount,
    });

    res.send(course);
  }),
);

// soft delete dan restore data course
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    // Cek id course ada
    const existing = await getCourse(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Course tidak ditemukan!" });
    }

    const course = await softDeleteCourse(req.params.id);
    if (!course) return res.status(404).json({ message: "Course gagal dinonaktifkan!" });
    return res.status(200).json({ message: "Course dinonaktifkan" });
  }),
);

router.post(
  "/restore/:id",
  asyncHandler(async (req, res) => {
    // Cek id course ada
    const existing = await getCourse(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Course tidak ditemukan!" });
    }

    const course = await restoreCourse(req.params.id);
    if (!course) return res.status(404).json({ message: "Course gagal diaktifkan!" });
    return res.status(200).json({ message: "Course diaktifkan" });
  }),
);

export default router;
