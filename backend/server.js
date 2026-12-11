
// ==========================================
// 1. IMPORT REQUIRED PACKAGES
// ==========================================

const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

// ==========================================
// 2. IMPORT DATABASE CONNECTION
// ==========================================

const connectDB = require("./config/db");

// Import Student Model
const Student = require("./models/student");

// ==========================================
// 3. CREATE EXPRESS APPLICATION
// ==========================================

const app = express();

// ==========================================
// 4. MIDDLEWARE
// ==========================================

const configuredOrigins = [
    process.env.FRONTEND_URL,
    ...(process.env.CORS_ORIGINS || "").split(",")
].map((origin) => origin.trim()).filter(Boolean);
const allowedOrigins = new Set(configuredOrigins);

if (process.env.NODE_ENV !== "production") {
    allowedOrigins.add("http://localhost:5173");
    allowedOrigins.add("http://127.0.0.1:5173");
}

app.use(cors({
    origin: (origin, callback) => {
        callback(null, !origin || allowedOrigins.has(origin));
    }
}));

app.use(express.json());

// ==========================================
// 5. HOME ROUTE
// ==========================================

app.get("/", (req, res) => {
    res.send("Welcome to Servora Backend!");
});

// ==========================================
// 6. TEST API ROUTE
// ==========================================

app.get("/api/test", (req, res) => {
    res.json({
        message: "Express Backend is Working!",
        status: "Success"
    });
});

// ==========================================
// 7. STUDENT API
// ==========================================

app.get("/api/students", async (req, res) => {

    try {

        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// ==========================================
// 9. START SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

async function startServer() {

    try {

        // Connect to MongoDB first
        await connectDB();

        console.log("MongoDB Connected Successfully!");

        // Start Express server
        app.listen(PORT, () => {

            console.log(
                `Servora Backend running on port ${PORT}`
            );

        });

    } catch (error) {

        console.error(
            "Server startup failed:",
            error.message
        );

        process.exit(1);

    }

}

// Execute server
startServer();