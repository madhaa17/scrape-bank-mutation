const express = require("express");
const router = express.Router();
const { authenticate } = require("../middlewares/auth");
const { requireAdmin } = require("../middlewares/admin");

const adminBankController = require("../controllers/admin/bank.controller");
const adminUserController = require("../controllers/admin/user.controller");

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(requireAdmin);

// Bank Management Routes
router.get("/banks", adminBankController.getAllBanks);
router.get("/banks/:id", adminBankController.getBankById);
router.post("/banks", adminBankController.createBank);
router.put("/banks/:id", adminBankController.updateBank);
router.delete("/banks/:id", adminBankController.deleteBank);

// User Management Routes
router.get("/users", adminUserController.getAllUsers);
router.get("/users/:id", adminUserController.getUserById);
router.post("/users", adminUserController.createUser);
router.put("/users/:id", adminUserController.updateUser);
router.delete("/users/:id", adminUserController.deleteUser);
router.patch("/users/:id/toggle-status", adminUserController.toggleUserStatus);

module.exports = router;

