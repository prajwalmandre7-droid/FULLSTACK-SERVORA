
const mongoose = require("mongoose");
const Booking = require("./models/Booking");

// Test whether the Booking model loads correctly
console.log("Booking model loaded successfully!");

// Display the collection name
console.log("Collection name:", Booking.collection.name);

// Display all schema fields
console.log(
  "Booking fields:",
  Object.keys(Booking.schema.paths)
);

// Create a temporary booking object in memory
const testBooking = new Booking({
  customer: new mongoose.Types.ObjectId(),
  worker: null,
  serviceName: "Electrical Repair",
  bookingDate: new Date("2026-12-15"),
  amount: 800
});

// Validate the temporary object
const error = testBooking.validateSync();

if (error) {
  console.log("Validation failed:", error.message);
} else {
  console.log("Booking validation successful!");
  console.log("Test booking:", testBooking.toObject());
}
