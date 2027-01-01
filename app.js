import express from "express";
import userRoute from "./routes/userRoute.js";
import tutorRoute from "./routes/tutorRoute.js";
import categoryRoute from "./routes/categoryRoute.js";
import courseRoute from "./routes/courseRoute.js";
import reviewRoute from "./routes/reviewRoute.js";
import authRoute from "./routes/authRoute.js";

const app = express();

app.use(express.json());
app.use("/image/courses", express.static("public/courses"));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/user", userRoute);

app.use("/auth", authRoute);

app.use("/tutor", tutorRoute);

app.use("/category", categoryRoute);

app.use("/course", courseRoute);

app.use("/review", reviewRoute);

const duplicateMessages = {
  "users.email": "Email sudah digunakan!",
  "users.phone_number": "No. HP sudah digunakan!",
  "reviews.unique_user_course": "Course sudah direview!",
};

app.use((err, req, res, next) => {
  // handle body JSON yang rusak (misal salah ketik di Postman)
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Format JSON pada body tidak valid!" });
  }

  // handle duplicate value untuk field unique

  if (err.code === "ER_DUP_ENTRY") {
    // ambil nama key dari: "Duplicate entry '...' for key 'users.email'"
    const match = /for key '([^']+)'/.exec(err.sqlMessage || "");
    const key = match ? match[1] : "";

    return res.status(400).json({
      message: duplicateMessages[key] || "Data sudah digunakan!",
    });
  }

  console.error(err);
  res.status(500).json({ message: "Something broke on server!" });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
