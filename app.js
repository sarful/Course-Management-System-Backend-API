const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const courseRoutes = require("./routes/courseRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Allow the frontend to send JSON requests and auth cookies.
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Simple health-check route to confirm the API is online.
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Course Management System Backend API is running"
  });
});

// Main API route groups.
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);

// Fallback and centralized error handlers should stay last.
app.use(notFound);
app.use(errorHandler);

module.exports = app;
