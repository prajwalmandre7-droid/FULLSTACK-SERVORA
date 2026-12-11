
const mongoose = require("mongoose");

// Define the structure of a Servora booking
const bookingSchema = new mongoose.Schema(
  {
    // Customer who created the booking
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Worker assigned to the booking
    // Initially null because a worker may not be assigned yet
    worker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    // Name of the service booked
    serviceName: {
      type: String,
      required: true,
      trim: true
    },

    address: {
      type: String,
      trim: true,
      maxlength: 500
    },

    // Date on which the service is scheduled
    bookingDate: {
      type: Date,
      required: true
    },

    // Current booking status
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "in-progress",
        "completed",
        "cancelled"
      ],
      default: "pending"
    },

    // Service amount in Indian Rupees
    amount: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },

    // Payment status
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending"
    }
  },
  {
    // Automatically creates createdAt and updatedAt
    timestamps: true
  }
);

// Create the Booking model
const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;