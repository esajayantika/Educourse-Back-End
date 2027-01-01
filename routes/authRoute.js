import { Router } from "express";
import { createUser, loginUser } from "../services/userService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateRequired } from "../utils/validate.js";

const router = Router();

// register data user
router.post(
  "/register",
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

// login user
router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // validasi field wajib (password punya aturan sendiri di bawah)
    const errors = validateRequired({ email });

    // validasi password harus isi dan berupa string

    if (password === undefined || password === null || password === "") {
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

    const token = await loginUser(email, password);
    if (!token) {
      return res.status(401).json({ message: "email atau password salah!" });
    }

    res.status(200).json({ token });
  }),
);

export default router;
