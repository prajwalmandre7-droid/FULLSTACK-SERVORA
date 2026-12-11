
const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getMyProfile
} = require("../controllers/customerController");

// Get currently logged-in customer profile
router.get("/me", protect, getMyProfile);

module.exports = router;
