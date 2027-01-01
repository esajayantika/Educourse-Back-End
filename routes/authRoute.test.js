import { beforeAll, beforeEach, describe, expect, it, jest } from "@jest/globals";
import express from "express";
import request from "supertest";
import { updateUser } from "../services/userService";

// buat mock service, service boongan dari user service
const createUserMock = jest.fn();
const loginUserMock = jest.fn();

jest.unstable_mockModule("../services/userService.js", () => ({
  createUser: createUserMock,
  loginUser: loginUserMock,
}));

let app;

beforeAll(async () => {
  // import setelah pasang mock
  const { default: authRoute } = await import("./authRoute.js");

  // buat app kecil untuk test (tanpa koneksi db)
  app = express();
  app.use(express.json());
  app.use("/auth", authRoute);
});

// kosongkan mock tiap test
beforeEach(() => {
  jest.resetAllMocks();
});

// test register
describe("POST /auth/register", () => {
  it("sukses 201 saat register ok", async () => {
    // Arrange
    const payload = {
      full_name: "esa jayantika",
      email: "esa@gmail.com",
      password: "esa123",
      gender: "male",
      phone_number: "087229376332",
    };

    const createdUser = {
      user_id: 1,
      full_name: "esa jayantika",
      email: "esa@gmail.com",
      password: "esa123",
      gender: "male",
      phone_number: "087229376332",
    };

    createUserMock.mockResolvedValue(createdUser);

    // Act
    const response = await request(app).post("/auth/register").send(payload);
    // Assert
    expect(response.status).toBe(201);
    expect(response.body).toEqual(createdUser);
    expect(createUserMock).toHaveBeenCalledWith("esa jayantika", "esa@gmail.com", "esa123", "male", "087229376332");
  });

  it("melempar 400 ketika field required kosong", async () => {
    // Arrange
    const payload = {
      full_name: "",
      email: "esa@gmail.com",
      password: "esa123",
      gender: "male",
      phone_number: "087229376332",
    };

    // Act
    const response = await request(app).post("/auth/register").send(payload);
    // Assert
    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validasi gagal!");
    expect(response.body.errors.full_name).toBe("full_name tidak boleh kosong!");
    expect(createUserMock).not.toHaveBeenCalled();
  });

  it("melempar 400 ketika password kosong", async () => {
    // Arrange
    const payload = {
      full_name: "esa jayantika",
      email: "esa@gmail.com",
      password: "",
      gender: "male",
      phone_number: "087229376332",
    };

    // Act
    const response = await request(app).post("/auth/register").send(payload);
    // Assert
    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validasi gagal!");
    expect(response.body.errors.password).toBe("password wajib diisi!");
    expect(createUserMock).not.toHaveBeenCalled();
  });
});

// test login
describe("POST /auth/login", () => {
  it("sukses 200 saat login ok", async () => {
    // Arrange
    const payload = {
      email: "esaj@gmail.com",
      password: "$2b$10$BlWL3AduhAOBNuOhgd2NtefsB8HwbIC7nIMv/Au3PlOGA1GgcH3Yu",
    };
    // baru sampe sini=========================================================

    const createdUser = {
      user_id: 1,
      full_name: "esa jayantika",
      email: "esa@gmail.com",
      password: "esa123",
      gender: "male",
      phone_number: "087229376332",
    };

    createUserMock.mockResolvedValue(createdUser);

    // Act
    const response = await request(app).post("/auth/register").send(payload);
    // Assert
    expect(response.status).toBe(201);
    expect(response.body).toEqual(createdUser);
    expect(createUserMock).toHaveBeenCalledWith("esa jayantika", "esa@gmail.com", "esa123", "male", "087229376332");
  });

  it("melempar 400 ketika field required kosong", async () => {
    // Arrange
    const payload = {
      full_name: "",
      email: "esa@gmail.com",
      password: "esa123",
      gender: "male",
      phone_number: "087229376332",
    };

    // Act
    const response = await request(app).post("/auth/register").send(payload);
    // Assert
    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validasi gagal!");
    expect(response.body.errors.full_name).toBe("full_name tidak boleh kosong!");
    expect(createUserMock).not.toHaveBeenCalled();
  });

  it("melempar 400 ketika password kosong", async () => {
    // Arrange
    const payload = {
      full_name: "esa jayantika",
      email: "esa@gmail.com",
      password: "",
      gender: "male",
      phone_number: "087229376332",
    };

    // Act
    const response = await request(app).post("/auth/register").send(payload);
    // Assert
    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validasi gagal!");
    expect(response.body.errors.password).toBe("password wajib diisi!");
    expect(createUserMock).not.toHaveBeenCalled();
  });
});
