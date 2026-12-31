import { describe, expect, it } from "@jest/globals";
import { validateOptional, validateOptionalNumber, validateRequired, validateRequiredNumber } from "./validate.js";

// test validate required
describe("validateRequired", () => {
  it("mengembalikan error ketika field wajib kosong", () => {
    // Arrange
    const fields = { full_name: "", email: "esa@gmail.com" };
    // Act
    const result = validateRequired(fields);
    // Assert
    expect(result).toEqual({
      full_name: "full_name tidak boleh kosong!",
    });
  });

  it("pass ketika semua field wajib terisi", () => {
    // Arrange
    const fields = { full_name: "esajayantika", email: "esa@gmail.com" };
    // Act
    const result = validateRequired(fields);
    // Assert
    expect(result).toEqual({});
  });
});

// test validate optional
describe("validateOptional", () => {
  it("skip field yang tidak dikirim", () => {
    // Arrange
    const fields = { full_name: undefined };

    // Act
    const result = validateOptional(fields);
    // Asserts
    expect(result).toEqual({});
  });

  it("melempar error ketika field dikirim tapi kosong", () => {
    // Arrange
    const fields = { full_name: "  " };
    // Act
    const result = validateOptional(fields);
    // Asserts
    expect(result).toEqual({ full_name: "full_name tidak boleh kosong!" });
  });
});

// test validate required number
describe("validateRequiredNumber", () => {
  it("tolak nilai yang bukan angka", () => {
    // Arrange
    const fields = { price: "abc" };
    // Act
    const result = validateRequiredNumber(fields, { min: 0 });
    // Asserts
    expect(result).toEqual({
      price: "price field harus diisi dan berupa angka!",
    });
  });

  it("tolak desimal ketika mendefinisikan bilangan bulat", () => {
    // Arrange
    const fields = { price: 500.5 };
    // Act
    const result = validateRequiredNumber(fields, { integer: true, min: 1 });
    // Asserts
    expect(result).toEqual({
      price: "price harus berupa bilangan bulat!",
    });
  });

  it("tolak angka dibawah nilai minimum", () => {
    // Arrange
    const fields = { price: -100 };
    // Act
    const result = validateRequiredNumber(fields, { integer: true, min: 0 });
    // Asserts
    expect(result).toEqual({
      price: "price minimal 0!",
    });
  });
});

// test validate optional number
describe("validateOptionalNumber", () => {
  it("skip field kosong, null, atau undefined", () => {
    // Arrange
    const fields = {
      discount_amount: "",
      price_original: undefined,
      tutor_id: null,
    };
    // Act
    const result = validateOptionalNumber(fields, { min: 0 });
    // Assert
    expect(result).toEqual({});
  });

  it("tetap memproses dan validasi field yang dikirim", () => {
    // Arrange
    const fields = { discount_amount: -5 };
    // Act
    const result = validateOptionalNumber(fields, { min: 0 });
    // Asserts
    expect(result).toEqual({ discount_amount: "discount_amount minimal 0!" });
  });
});
