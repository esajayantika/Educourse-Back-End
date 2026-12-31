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
        const fields = {price = "abc"}
        // Act
        const result = validateRequiredNumber(fields, {min: 0})
        // Asserts
        expect(result).toEqual({
            price: "price harus berupa angka!",
        })
    })
    // baru sampe sini
})