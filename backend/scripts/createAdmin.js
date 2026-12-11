const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");

async function createAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PHONE, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PHONE || !ADMIN_PASSWORD) {
    throw new Error(
      "Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PHONE and ADMIN_PASSWORD in backend/.env."
    );
  }

  await connectDB();

  const email = ADMIN_EMAIL.trim().toLowerCase();
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    if (existingUser.role !== "admin") {
      throw new Error(
        "That email already belongs to a non-admin account. Use a different ADMIN_EMAIL."
      );
    }

    existingUser.name = ADMIN_NAME.trim();
    existingUser.phone = ADMIN_PHONE.trim();
    existingUser.password = await bcrypt.hash(ADMIN_PASSWORD, 12);
    await existingUser.save();

    console.log("Existing admin account updated from backend/.env.");
    return;
  }

  const password = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await User.create({
    name: ADMIN_NAME.trim(),
    email,
    phone: ADMIN_PHONE.trim(),
    password,
    role: "admin"
  });

  console.log("Admin account created.");
}

createAdmin()
  .catch((error) => {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
