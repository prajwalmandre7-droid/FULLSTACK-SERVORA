
const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({
    path: path.join(__dirname, ".env")
});

// ==========================================
// DATABASE CONNECTION
// ==========================================

const connectDB = require("./config/db");
const Student = require("./models/student");

// ==========================================
// EXPRESS APPLICATION
// ==========================================

const app = express();

// ==========================================
// CORS CONFIGURATION - FIXED
// ==========================================

// Read frontend URLs safely
const configuredOrigins = [
    process.env.FRONTEND_URL || "",
    ...(process.env.CORS_ORIGINS || "").split(",")
];

// Remove empty and invalid values safely
const allowedOrigins = new Set(
    configuredOrigins
        .filter((origin) => typeof origin === "string")
        .map((origin) => origin.trim())
        .filter(Boolean)
);

// Allow local development
if (process.env.NODE_ENV !== "production") {
    allowedOrigins.add("http://localhost:5173");
    allowedOrigins.add("http://127.0.0.1:5173");
}

console.log("CORS allowed origins:", [...allowedOrigins]);

app.use(cors({
    origin: (origin, callback) => {

        // Allow requests without an Origin header
        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.has(origin)) {
            return callback(null, true);
        }

        console.warn("Blocked CORS origin:", origin);
        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));

app.use(express.json());

// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {
    res.send("Welcome to Servora Backend!");
});

// ==========================================
// TEST API ROUTE
// ==========================================

app.get("/api/test", (req, res) => {
    res.status(200).json({
        message: "Express Backend is Working!",
        status: "Success"
    });
});

// ==========================================
// STUDENT API
// ==========================================

app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        console.error("Student API Error:", error);

        res.status(500).json({
            message: "Unable to fetch students"
        });
    }
});

// ==========================================
// SERVORA API ROUTES
// ==========================================

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// ==========================================
// SERVER STARTUP
// ==========================================

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {

        // Connect to MongoDB
        await connectDB();

        console.log("MongoDB Connected Successfully!");

        // Start Express server
        app.listen(PORT, "0.0.0.0", () => {
            console.log(
                `Servora Backend running on port ${PORT}`
            );
        });

    } catch (error) {

        console.error("Server startup failed:", error);

        process.exit(1);
    }
}

startServer();
