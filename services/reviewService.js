import { pool } from "../database.js";

// membaca isi tabel reviews tertentu pada database educourse
export async function getReview(id) {
  const [rows] = await pool.query(`SELECT * FROM reviews WHERE review_id = ?`, [id]);
  return rows[0];
}

// membuat data baru CREATE review di tabel reviews
export async function createReview(user_id, course_id, review_desc, review_score) {
  const [result] = await pool.query(
    `
    INSERT INTO reviews (user_id, course_id, review_desc, review_score) 
    VALUES (?, ?, ?, ?)`,
    [user_id, course_id, review_desc, review_score],
  );
  //   tampilkan hasil inputan
  return getReview(result.insertId);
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
