import { Router } from "express";
import { getUsers, getUser, createUser, updateUser } from "../services/userService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateRequired, validateOptional } from "../utils/validate.js";
import { isAdmin, verifyToken, IsThisYou } from "../middleware/auth.js";

const router = Router();

// tampilkan list user
router.get(
  "/",
  verifyToken,
  isAdmin,
  asyncHandler(async (req, res) => {
    const users = await getUsers();
    res.send(users);
  }),
);

// tampilkan salah satu user
router.get(
  "/:id",
  verifyToken,
  IsThisYou,
  asyncHandler(async (req, res) => {
    const user = await getUser(req.params.id);
    // Cek id user ada
    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan!" });
    }
    res.send(user);
  }),
);

// tambah data user
router.post(
  "/",
  verifyToken,
  isAdmin,
  asyncHandler(async (req, res) => {
    const { full_name, email, password, gender, phone_number } = req.body;

    // validasi field wajib (password punya aturan sendiri di bawah)
    const errors = validateRequired({ full_name, email, gender, phone_number });

    // validasi password harus isi dan berupa string

    if (password === undefined || password === "") {
      errors.password = "password wajib diisi!";
    } else if (typeof password !== "string") {
      errors.password = "password tidak valid!";
    } else if (password.trim() === "") {
      errors.password = "password tidak boleh kosong!";
    }

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    const user = await createUser(full_name, email, password, gender, phone_number);
    res.status(201).send(user);
  }),
);

// edit data user
router.patch(
  "/:id",
  verifyToken,
  IsThisYou,
  asyncHandler(async (req, res) => {
    // Cek id user ada
    const existing = await getUser(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "User tidak ditemukan!" });
    }

    const { full_name, email, gender, phone_number, password } = req.body;

    // validasi field yang dikirim (hanya dicek kalau ada)
    const errors = validateOptional({ full_name, email, gender, phone_number });
    // hanya password berupa string yang lolos (bolean,number,aray otomatis error)
    if (password !== undefined && password !== "" && typeof password !== "string") {
      errors.password = "password tidak valid!";
    }

    // lempar eror ke respon jika ada
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validasi gagal!", errors });
    }

    // update setelah melewati pemeriksaan
    const user = await updateUser(req.params.id, {
      full_name,
      email,
      gender,
      phone_number,
      password,
    });

    res.send(user);
  }),
);

export default router;
