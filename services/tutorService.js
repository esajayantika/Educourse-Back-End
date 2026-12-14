import { pool } from "../database.js";

// membaca isi tabel tutor (untuk keperluan option create courses)
export async function getTutorLookup() {
  const [rows] = await pool.query("SELECT tutor_id, tutor_name FROM tutors WHERE is_active = 1");
  return rows;
}

// membaca isi tabel tutor tertentu pada database educourse
export async function getTutor(id) {
  const [rows] = await pool.query(`SELECT * FROM tutors WHERE tutor_id = ?`, [id]);
  return rows[0];
}

// membuat data baru CREATE tutor di tabel users
export async function createTutor(tutor_name, tutor_position, tutor_company, tutor_experience) {
  const [result] = await pool.query(
    `
    INSERT INTO tutors (tutor_name, tutor_position, tutor_company, tutor_experience) 
    VALUES (?,?,?,?)`,
    [tutor_name, tutor_position, tutor_company, tutor_experience],
  );
  const tutor_id = result.insertId;
  //   tampilkan hasil inputan
  return getTutor(tutor_id);
}

// update data tutor
export async function updateTutor(id, data) {
  const Fields = ["tutor_name", "tutor_position", "tutor_company", "tutor_experience"];
  const sets = [];
  const values = [];

  // update field yang dikirim
  for (const field of Fields) {
    if (data[field] !== undefined) {
      sets.push(`${field} = ?`);
      values.push(data[field].trim());
    }
  }

  // jika tidak ada field yang diubah
  if (sets.length === 0) {
    return getTutor(id);
  }

  values.push(id);
  await pool.query(`UPDATE tutors SET ${sets.join(", ")} WHERE tutor_id = ?`, values);

  return getTutor(id);
}

// soft delete
export async function softDeleteTutor(id) {
  const [result] = await pool.query("UPDATE tutors SET is_active = 0 WHERE tutor_id = ?", [id]);
  return result.affectedRows > 0;
}

// restore data
export async function restoreTutor(id) {
  const [result] = await pool.query("UPDATE tutors SET is_active = 1 WHERE tutor_id = ?", [id]);
  return result.affectedRows > 0;
}
