import { pool } from "../database.js";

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

// membaca isi tabel course pada database educourse, gimana caranya nampilin tutornya juga berdasarkan id tutor apakah join dulu baru di tampilin supaya respon ke FE sesuai dengan konten desain figma.
export async function getCourses() {
  const [rows] = await pool.query("SELECT course_name, course_img, price FROM courses");
  return rows;
}
