import jwt from "jsonwebtoken";

// cek token hrus ada dulu
export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!req.headers.authorization?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Please login to continue!" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token!" });
  }
};

// cek hanya bisa untuk role admin
export const isAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Access Denied!" });
  }
  next();
};

// cek hanya bisa si pemilik akun dan admin
export const IsThisYou = (req, res, next) => {
  const isOwner = Number(req.user?.id) === Number(req.params.id);
  const isAdmin = req.user?.role === "admin";
  if (!isOwner && !isAdmin) {
    return res.status(403).json({ message: "Access Denied!" });
  }
  next();
};
