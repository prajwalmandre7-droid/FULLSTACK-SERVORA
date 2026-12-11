
const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

const {
  getBookings,
  createBooking,
  acceptBooking,
  updateBookingStatus
} = require("../controllers/bookingController");

router.get("/", protect, getBookings);
router.post("/", protect, authorize("customer"), createBooking);
router.patch("/:id/accept", protect, authorize("worker"), acceptBooking);
router.patch("/:id/status", protect, updateBookingStatus);

module.exports = router;
