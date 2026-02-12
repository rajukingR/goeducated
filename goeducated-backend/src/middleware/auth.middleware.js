const jwt = require("jsonwebtoken");
const User = require("../models/user.model.js");
const Student = require("../models/student.model.js");

const authenticate = async (req, res, next) => {
  try {
    const auth = req.header("Authorization");
    if (!auth) {
      return res.status(401).json({ error: "No token provided" });
    }

    const token = auth.replace(/^Bearer\s*/, "");

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.SECRET_KEY);
    } catch (err) {
      return res.status(400).json({ error: "Invalid token" });
    }

    // Identify token type
    if (decoded.type === "USER") {
      req.userType = "USER";
      req.user = decoded;
    } else if (decoded.type === "STUDENT") {
      req.userType = "STUDENT";
      req.student = decoded;
    } else {
      return res.status(400).json({ error: "Invalid token type" });
    }

    next();
  } catch (err) {
    return res.status(500).json({ error: "Authentication error", details: err.message });
  }
};

const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user || req.userType !== "USER") {
      return res.status(401).json({ error: "User authentication required" });
    }

    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Access denied. Insufficient permissions." });
    }

    next();
  };
};

module.exports = { authenticate, authorize };
