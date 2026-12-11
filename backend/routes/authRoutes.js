
const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  logoutUser
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// Registration API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Revoke the current login token.
router.post("/logout", protect, logoutUser);

module.exports = router;
