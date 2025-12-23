const express = require("express");
const router = express.Router();

const authRoutes = require("./auth.routes");
const adminRoutes = require("./admin.routes");
const clientRoutes = require("./client.routes");

// Public routes
router.use("/auth", authRoutes);

// Admin routes (requires admin role)
router.use("/admin", adminRoutes);

// Client routes (requires authentication)
router.use("/client", clientRoutes);

module.exports = router;
