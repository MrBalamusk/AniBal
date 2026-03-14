import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing auth token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "anibal-local-secret");
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid auth token", detail: error.message });
  }
};