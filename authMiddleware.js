const jwt = require("jsonwebtoken");

// ✅ General protect
const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      return next();
    } catch (error) {
      return res.status(401).json({ message: "Token failed ❌" });
    }
  }

  return res.status(401).json({ message: "No token ❌" });
};

// ✅ Role-based middleware
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required role: ${roles.join(" or ")} ❌`,
      });
    }
    next();
  };
};

module.exports = { protect, requireRole };