const express = require("express");
const router = express.Router();
const scrapingController = require("../controllers/scraping.controller");
const { authenticate } = require("../middlewares/auth");

// All scraping routes require authentication
router.use(authenticate);

router.post("/sessions", scrapingController.createSession);
router.get("/sessions/:sessionId", scrapingController.getSession);
router.post("/sessions/:sessionId/launch", scrapingController.launchBrowser);
router.post("/sessions/:sessionId/login", scrapingController.loginBank);
router.post("/sessions/:sessionId/scrape", scrapingController.scrapeData);
router.post("/sessions/:sessionId/mutation", scrapingController.performMutation);

module.exports = router;

