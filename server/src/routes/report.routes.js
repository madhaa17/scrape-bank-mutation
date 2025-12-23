const express = require("express");
const router = express.Router();
const reportController = require("../controllers/report.controller");
const { authenticate } = require("../middlewares/auth");

// All report routes require authentication
router.use(authenticate);

router.post("/sessions/:sessionId/generate", reportController.generateReport);
router.get("/sessions/:sessionId", reportController.getReport);
router.get("/sessions/:sessionId/download", reportController.downloadReport);

module.exports = router;

