const express = require("express");
const router = express.Router();
const bankController = require("../controllers/bank.controller");
const { authenticate } = require("../middlewares/auth");

// Public routes (or protected if needed)
router.get("/", bankController.getAllBanks);
router.get("/:id", bankController.getBankById);

module.exports = router;

