import jwt from "jsonwebtoken";

// ✅ 1. Decodes token and attaches ID and Role to req.user
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "abc"); // Ensure "abc" matches your login secret

    req.user = {
      id: decoded.id || decoded._id || decoded.userId,
      userId: decoded.userId || decoded.id || decoded._id,
      usertype: decoded.usertype || decoded.role,
      role: decoded.role || decoded.usertype
    };

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ 2. Checks if the user is an admin
export default verifyToken