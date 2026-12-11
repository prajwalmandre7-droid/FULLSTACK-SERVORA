
const mongoose = require("mongoose");

// Define the structure of a Servora user
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      select: false
    },

    role: {
      type: String,
      enum: ["customer", "worker", "admin"],
      default: "customer"
    }
  },
  {
    timestamps: true
  }
);

// Create the User model
const User = mongoose.model("User", userSchema);

module.exports = User;
