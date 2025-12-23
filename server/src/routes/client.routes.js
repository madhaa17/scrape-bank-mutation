const express = require("express");
const router = express.Router();
const { authenticate } = require("../middlewares/auth");

const bankController = require("../controllers/bank.controller");
const scrapingController = require("../controllers/scraping.controller");
const reportController = require("../controllers/report.controller");

// All client routes require authentication
router.use(authenticate);

// Banks (read-only for clients)
router.get("/banks", bankController.getAllBanks);
router.get("/banks/:id", bankController.getBankById);

// Scraping routes
router.post("/scraping/sessions", scrapingController.createSession);
router.get("/scraping/sessions/:sessionId", scrapingController.getSession);
router.post("/scraping/sessions/:sessionId/launch", scrapingController.launchBrowser);
router.post("/scraping/sessions/:sessionId/login", scrapingController.loginBank);
router.post("/scraping/sessions/:sessionId/scrape", scrapingController.scrapeData);
router.post("/scraping/sessions/:sessionId/mutation", scrapingController.performMutation);

// Report routes
router.post("/reports/sessions/:sessionId/generate", reportController.generateReport);
router.get("/reports/sessions/:sessionId", reportController.getReport);
router.get("/reports/sessions/:sessionId/download", reportController.downloadReport);

module.exports = router;

