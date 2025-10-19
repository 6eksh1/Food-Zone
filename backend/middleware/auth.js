// middleware/auth.js
import jwt from "jsonwebtoken";

export function auth(required = true) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      if (required) return res.status(401).json({ message: "No token provided" });
      else { req.user = null; return next(); }
    }
    const [, token] = authHeader.split(" ");
    if (!token) return res.status(401).json({ message: "Invalid token" });
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload; // contains { id, email }
      next();
    } catch (err) {
      return res.status(401).json({ message: "Invalid token" });
    }
  };
}
