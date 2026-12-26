import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Forbidden: insufficient permissions",
      });
    }

    next();
  };
};
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
          message: "Access denied. No token provided",
        });
      }
      const token = authHeader.split(" ")[1];
      try {
        if (!process.env.JWT_SECRET) {
          return res.status(500).json({
            message: "Server configuration error",
          });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
      } catch (error) {
        return res.status(401).json({
          message: "Invalid or expired token",
        });
      }
  
  };
  export { authorizeRoles };
  export default authMiddleware;