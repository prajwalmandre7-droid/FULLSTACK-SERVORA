const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const AuthSession = require("../models/AuthSession");
const User = require("../models/User");

const SESSION_TTL_SECONDS = 30 * 24 * 60 * 60;

const generateToken = async (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured.");
  }

  const tokenId = crypto.randomBytes(32).toString("hex");
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: SESSION_TTL_SECONDS,
    jwtid: tokenId
  });

  await AuthSession.create({
    userId,
    tokenId,
    expiresAt: new Date(Date.now() + SESSION_TTL_SECONDS * 1000)
  });

  return token;
};

const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password, role = "customer" } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "Please provide name, email, phone and password."
      });
    }

    if (!["customer", "worker"].includes(role)) {
      return res.status(400).json({
        message: "Role must be customer or worker."
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password: hashedPassword,
      role
    });

    return res.status(201).json({
      message: "Registration successful.",
      token: await generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "An account with this email already exists."
      });
    }

    console.error("REGISTER ERROR:", error.stack || error);
    return res.status(500).json({
      message: "Server error during registration."
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof role !== "string" ||
      !email.trim() ||
      !password.trim() ||
      !role.trim()
    ) {
      return res.status(400).json({
        message: "Please enter email, password and role."
      });
    }

    if (!["customer", "worker", "admin"].includes(role)) {
      return res.status(400).json({
        message: "Role must be customer, worker or admin."
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    if (user.role !== role) {
      return res.status(403).json({
        message: "Please select the correct account type."
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    return res.status(200).json({
      message: "Login successful!",
      token: await generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error.stack || error);
    return res.status(500).json({
      message: "Server error during login."
    });
  }
};

const logoutUser = async (req, res) => {
  await AuthSession.deleteOne({
    tokenId: req.authSessionId,
    userId: req.user.id
  });

  return res.status(200).json({
    message: "Logout successful."
  });
};

module.exports = { registerUser, loginUser, logoutUser };
