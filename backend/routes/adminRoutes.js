const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { getOverview, getUsers } = require("../controllers/adminController");

const router = express.Router();

router.use(protect, authorize("admin"));
router.get("/overview", getOverview);
router.get("/users", getUsers);

module.exports = router;
