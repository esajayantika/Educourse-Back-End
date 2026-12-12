// kumpulan helper validasi input request

// validasi field wajib: semua harus berupa string dan tidak kosong
export function validateRequired(fields) {
  const errors = {};

  for (const [field, value] of Object.entries(fields)) {
    if (typeof value !== "string" || value.trim() === "") {
      errors[field] = `${field} tidak boleh kosong!`;
    }
  }

  return errors;
}

// validasi field opsional (PATCH/PUT): hanya dicek kalau field dikirim
export function validateOptional(fields) {
  const errors = {};

  for (const [field, value] of Object.entries(fields)) {
    if (value !== undefined && (typeof value !== "string" || value.trim() === "")) {
      errors[field] = `${field} tidak boleh kosong!`;
    }
  }

  return errors;
}
