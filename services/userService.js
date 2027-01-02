import { pool } from "../database.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const saltRound = 10;

// membaca isi tabel user pada database educourse
export async function getUsers() {
  const [rows] = await pool.query("SELECT user_id, full_name, email, gender, phone_number FROM users");
  return rows;
}

// membaca salah satu data di dalam tabel users
export async function getUser(id) {
  const [rows] = await pool.query(
    `
    SELECT user_id,
    full_name,
    email,
    gender,
    phone_number 
    FROM users
    WHERE user_id = ?`,
    [id],
  );
  return rows[0];
}

// membuat data baru CREATE user di tabel users
export async function createUser(full_name, email, password, gender, phone_number) {
  const hashedPass = await bcrypt.hash(password, saltRound);
  const [result] = await pool.query(
    `
    INSERT INTO users (full_name, email, password, gender, phone_number) 
    VALUES (?,?,?,?,?)`,
    [full_name, email, hashedPass, gender, phone_number],
  );
  const user_id = result.insertId;
  //   tampilkan hasil inputan
  return getUser(user_id);
}

// Update data user tertentu
export async function updateUser(id, data) {
  const allowFields = ["full_name", "email", "gender", "phone_number"];
  const sets = [];
  const values = [];

  // update field yang dikirim
  for (const field of allowFields) {
    if (data[field] !== undefined) {
      sets.push(`${field} = ?`);
      values.push(data[field].trim());
    }
  }

  // Password hanya di send kalau diisi
  if (data.password !== undefined && data.password !== "") {
    const hashedPass = await bcrypt.hash(data.password, saltRound);
    sets.push("password = ?");
    values.push(hashedPass);
  }

  // jika tidak ada field yang diubah
  if (sets.length === 0) {
    return getUser(id);
  }

  values.push(id);
  await pool.query(`UPDATE users SET ${sets.join(", ")} WHERE user_id = ?`, values);

  return getUser(id);
}

export const getUserEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

export const loginUser = async (email, password) => {
  const user = await getUserEmail(email);
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;

  return jwt.sign({ id: user.user_id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
};
