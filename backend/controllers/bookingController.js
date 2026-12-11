const mongoose = require("mongoose");
const Booking = require("../models/Booking");

const bookingStatuses = [
  "pending",
  "accepted",
  "in-progress",
  "completed",
  "cancelled"
];

const getBookings = async (req, res) => {
  try {
    const filter = {};

    if (req.user.role === "customer") {
      filter.customer = req.user.id;
    } else if (req.user.role === "worker") {
      filter.$or = [
        { worker: req.user.id },
        { worker: null, status: "pending" }
      ];
    }

    if (bookingStatuses.includes(req.query.status)) {
      filter.status = req.query.status;
    }

    if (typeof req.query.search === "string" && req.query.search.trim()) {
      const escapedSearch = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.serviceName = { $regex: escapedSearch, $options: "i" };
    }

    const bookings = await Booking.find(filter)
      .populate("customer", "name email phone")
      .populate("worker", "name email phone")
      .sort({ createdAt: -1 });

    const results = bookings.map((booking) => {
      const result = booking.toObject();

      if (req.user.role === "worker" && !result.worker) {
        result.address = undefined;
        if (result.customer) {
          result.customer = { name: "Customer" };
        }
      }

      return result;
    });

    return res.status(200).json({ success: true, bookings: results });
  } catch (error) {
    console.error("Get Bookings Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load bookings."
    });
  }
};

const createBooking = async (req, res) => {
  try {
    const { serviceName, bookingDate, amount, address } = req.body || {};

    if (
      typeof serviceName !== "string" ||
      !serviceName.trim() ||
      !bookingDate ||
      amount === undefined ||
      amount === null ||
      amount === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide service name, booking date and amount."
      });
    }

    const parsedDate = new Date(bookingDate);
    const parsedAmount = Number(amount);

    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking date."
      });
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount < 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid booking amount."
      });
    }

    const booking = await Booking.create({
      customer: req.user.id,
      serviceName: serviceName.trim(),
      ...(typeof address === "string" && address.trim()
        ? { address: address.trim() }
        : {}),
      bookingDate: parsedDate,
      amount: parsedAmount
    });

    await booking.populate("customer", "name email phone");

    return res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      booking
    });
  } catch (error) {
    console.error("Create Booking Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to create booking."
    });
  }
};

const acceptBooking = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID."
      });
    }

    const booking = await Booking.findOneAndUpdate(
      {
        _id: req.params.id,
        worker: null,
        status: "pending"
      },
      {
        $set: { worker: req.user.id, status: "accepted" }
      },
      { new: true, runValidators: true }
    )
      .populate("customer", "name email phone")
      .populate("worker", "name email phone");

    if (!booking) {
      const exists = await Booking.exists({ _id: req.params.id });
      return res.status(exists ? 409 : 404).json({
        success: false,
        message: exists
          ? "This booking has already been assigned or is no longer available."
          : "Booking not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking accepted.",
      booking
    });
  } catch (error) {
    console.error("Accept Booking Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to accept booking."
    });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body || {};

    if (!bookingStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid booking status."
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID."
      });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found."
      });
    }

    if (req.user.role === "customer") {
      const isOwner = booking.customer.toString() === req.user.id;
      if (!isOwner || booking.status !== "pending" || status !== "cancelled") {
        return res.status(403).json({
          success: false,
          message: "Customers can cancel only their own pending bookings."
        });
      }
    } else if (req.user.role === "worker") {
      const isAssignedWorker = booking.worker?.toString() === req.user.id;
      const validTransition =
        (booking.status === "accepted" && status === "in-progress") ||
        (booking.status === "in-progress" && status === "completed");

      if (!isAssignedWorker || !validTransition) {
        return res.status(403).json({
          success: false,
          message: "Workers can update only their assigned jobs through the next valid status."
        });
      }
    } else if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "You cannot update this booking."
      });
    }

    booking.status = status;
    await booking.save();
    await booking.populate("customer", "name email phone");
    await booking.populate("worker", "name email phone");

    return res.status(200).json({
      success: true,
      message: "Booking status updated.",
      booking
    });
  } catch (error) {
    console.error("Update Booking Status Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update booking status."
    });
  }
};

module.exports = {
  getBookings,
  createBooking,
  acceptBooking,
  updateBookingStatus
};
