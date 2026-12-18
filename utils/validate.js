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

// ubah input jadi angka; null kalau bukan angka valid
function toNumber(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
  }
  return null;
}

// validasi angka wajib (bisa desimal, atau integer kalau diminta)
export function validateRequiredNumber(fields, { integer = false, min = null } = {}) {
  const errors = {};

  for (const [field, value] of Object.entries(fields)) {
    const num = toNumber(value);

    if (num === null) {
      errors[field] = `${field} field harus diisi dan berupa angka!`;
    } else if (integer && !Number.isInteger(num)) {
      errors[field] = `${field} harus berupa bilangan bulat!`;
    } else if (min !== null && num < min) {
      errors[field] = `${field} minimal ${min}!`;
    }
  }

  return errors;
}

// validasi angka opsional: field kosong/tidak dikirim dilewati (PUT/PATCH/POST)
export function validateOptionalNumber(fields, options = {}) {
  const filled = {};

  for (const [field, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null && value !== "") {
      filled[field] = value;
    }
  }

  return validateRequiredNumber(filled, options);
}
