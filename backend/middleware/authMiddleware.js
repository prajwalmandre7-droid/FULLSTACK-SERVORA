
const jwt = require("jsonwebtoken");
const AuthSession = require("../models/AuthSession");
const User = require("../models/User");

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Not authorized. Please login."
    });
  }

  let decoded;
  try {
    const token = authHeader.slice("Bearer ".length);
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token."
    });
  }

  if (typeof decoded !== "object" || !decoded.id || !decoded.jti) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token."
    });
  }

  const [user, activeSession] = await Promise.all([
    User.findById(decoded.id).select("_id name email role"),
    AuthSession.findOne({
      userId: decoded.id,
      tokenId: decoded.jti,
      expiresAt: { $gt: new Date() }
    }).select("_id")
  ]);

  if (!user || !activeSession) {
    return res.status(401).json({
      success: false,
      message: "This session is invalid, expired, or has been signed out."
    });
  }

  req.authSessionId = decoded.jti;
  req.user = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role
  };
  next();
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: "You do not have permission to access this resource."
    });
  }

  next();
};

module.exports = { protect, authorize };
