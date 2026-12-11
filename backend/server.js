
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
// PRODUCTION CORS CONFIGURATION
// ==========================================

// Add frontend URLs from Render environment variables
const configuredOrigins = [
    process.env.FRONTEND_URL || "",
    ...(process.env.CORS_ORIGINS || "").split(",")
];

// Clean and normalize URLs
const allowedOrigins = new Set(
    configuredOrigins
        .map(origin => origin.trim().replace(/\/+$/, ""))
        .filter(Boolean)
);

// Allow local development
allowedOrigins.add("http://localhost:5173");
allowedOrigins.add("http://localhost:5174");
allowedOrigins.add("http://127.0.0.1:5173");

// Explicitly allow the known Vercel deployments
allowedOrigins.add(
    "https://fullstack-servoraa-klzb4z9si-prajwalmandre7-7588.vercel.app"
);

allowedOrigins.add(
    "https://fullstack-servoraa-dzhte3xwp-prajwalmandre7-7588.vercel.app"
);

allowedOrigins.add(
    "https://fullstack-servoraa.vercel.app"
);

// Allow future preview deployments of this Servora Vercel project only
const isAllowedVercelOrigin = (origin) => {
    try {
        const url = new URL(origin);

        return (
            url.protocol === "https:" &&
            /^fullstack-servoraa-[a-z0-9-]+-prajwalmandre7-7588\.vercel\.app$/.test(
                url.hostname
            )
        );
    } catch {
        return false;
    }
};

const corsOptions = {
    origin: (origin, callback) => {

        // Requests without an Origin header
        if (!origin) {
            return callback(null, true);
        }

        const normalizedOrigin = origin.replace(/\/+$/, "");

        if (
            allowedOrigins.has(normalizedOrigin) ||
            isAllowedVercelOrigin(normalizedOrigin)
        ) {
            return callback(null, true);
        }

        console.warn("Blocked CORS origin:", origin);

        return callback(new Error("Origin not allowed by Servora CORS"));
    },

    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS"
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ],

    credentials: true,

    optionsSuccessStatus: 204
};

// CORS must run before all API routes.
// This middleware also handles OPTIONS preflight requests.
app.use(cors(corsOptions));

// ==========================================
// BODY PARSING
// ==========================================

app.use(express.json());

// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {
    res.status(200).send("Welcome to Servora Backend!");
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

        await connectDB();

        console.log("MongoDB Connected Successfully!");

        console.log(
            "Allowed CORS origins:",
            [...allowedOrigins]
        );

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
