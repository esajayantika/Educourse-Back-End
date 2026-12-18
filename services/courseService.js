import { pool } from "../database.js";

// membaca isi tabel categories (untuk keperluan option create courses)
export async function getCategoryLookup() {
  const [rows] = await pool.query("SELECT * FROM categories");
  return rows;
}

// membaca isi tabel categories tertentu pada database educourse
export async function getCategory(id) {
  const [rows] = await pool.query(`SELECT * FROM categories WHERE category_id = ?`, [id]);
  return rows[0];
}

// membuat data baru CREATE category di tabel categories
export async function createCategory(category_name) {
  const [result] = await pool.query(
    `
    INSERT INTO categories (category_name) 
    VALUES (?)`,
    [category_name],
  );
  const category_id = result.insertId;
  //   tampilkan hasil inputan
  return getCategory(category_id);
}

// update data category
export async function updateCategory(id, data) {
  await pool.query(`UPDATE categories SET category_name = ? WHERE category_id = ?`, [data.category_name, id]);

  return getCategory(id);
}

// hitung course yang menggunakan kategori tertentu
export async function countCoursesByCategory(id) {
  const [rows] = await pool.query("SELECT COUNT(*) AS total FROM courses WHERE category_id = ?", [id]);
  return rows[0].total;
}

// delete data category
export async function deleteCategory(id) {
  const [result] = await pool.query("DELETE FROM categories WHERE category_id = ?", [id]);
  return result.affectedRows > 0;
}

// ======================================== SERVICE COURSE ====================================================
// show list course for main menu/overview
export async function getCourses() {
  const [rows] = await pool.query(
    `SELECT 
    c.course_id, 
    c.course_name,
    c.course_img,
    c.course_desc,
    c.price_original,
    c.discount_amount,
    t.tutor_name,
    t.tutor_position,
    t.tutor_company,
    COUNT(r.review_id) AS total_reviews,
    AVG(r.review_score) AS average_rating

    FROM courses c
    LEFT JOIN tutors t ON c.tutor_id = t.tutor_id
    LEFT JOIN reviews r ON r.course_id = c.course_id
    GROUP BY c.course_id, t.tutor_id
    `,
  );
  return rows;
}

// ambil objek course beserta tutor yang mengajar
const courseTutor = async (id) => {
  const [hasil1] = await pool.query(
    `SELECT c.*, t.* 
  FROM courses c
  JOIN tutors t ON c.tutor_id = t.tutor_id
  WHERE c.course_id = ?`,
    [id],
  );
  return hasil1[0];
};

// ambil list review di suatu course
const userReview = async (id) => {
  const [hasil2] = await pool.query(
    `SELECT r.*, u.full_name AS reviewer_name 
  FROM reviews r
  JOIN users u ON r.user_id = u.user_id
  WHERE r.course_id = ?;`,
    [id],
  );
  return hasil2;
};
// show detail course
export async function getDetailCourse(id) {
  const course = await courseTutor(id);
  // cek course ada atau tidak
  if (!course) return null;

  const reviews = await userReview(id);
  // gabungkan keduanya
  return { course, reviews };
}
// show data course by id
export async function getCourse(id) {
  const [rows] = await pool.query("SELECT * FROM courses WHERE course_id = ?", [id]);
  return rows[0];
}

// tambah data courses
export async function createCourse(tutor_id, category_id, course_name, course_desc, price_original, discount_amount) {
  const [result] = await pool.query(
    `
    INSERT INTO courses (tutor_id, category_id, course_name, course_desc, price_original, discount_amount) 
    VALUES (?, ?, ?, ?, ?, ?)`,
    [tutor_id, category_id, course_name, course_desc, price_original, discount_amount],
  );
  const course_id = result.insertId;
  //   tampilkan hasil inputan
  return getCourse(course_id);
}

// Update data course tertentu
export async function updateCourse(id, data) {
  const allowFields = ["tutor_id", "category_id", "course_name", "price_original", "discount_amount"];
  const sets = [];
  const values = [];

  // update field yang dikirim
  for (const field of allowFields) {
    if (data[field] !== undefined) {
      sets.push(`${field} = ?`);
      values.push(typeof data[field] === "string" ? data[field].trim() : data[field]);
    }
  }

  // course_desc hanya di send kalau diisi
  if (data.course_desc !== undefined && data.course_desc !== "") {
    sets.push("course_desc = ?");
    values.push(data.course_desc);
  }

  // jika tidak ada field yang diubah
  if (sets.length === 0) {
    return getCourse(id);
  }

  values.push(id);
  await pool.query(`UPDATE courses SET ${sets.join(", ")} WHERE course_id = ?`, values);

  return getCourse(id);
}

// Soft delete course
export async function softDeleteCourse(id) {
  const [result] = await pool.query("UPDATE courses SET is_active = 0 WHERE course_id = ?", [id]);
  return result.affectedRows > 0;
}

// restore course
export async function restoreCourse(id) {
  const [result] = await pool.query("UPDATE courses SET is_active = 1 WHERE course_id = ?", [id]);
  return result.affectedRows > 0;
}
