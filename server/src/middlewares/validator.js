const { body, validationResult } = require("express-validator");

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

exports.validateRegister = [
  body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 6 }),
  body("name").optional().trim(),
  validate,
];

exports.validateLogin = [
  body("email").isEmail().normalizeEmail(),
  body("password").notEmpty(),
  validate,
];

exports.validateCreateSession = [body("bankId").isUUID(), validate];

exports.validateScrape = [
  body("dateFrom").optional().isISO8601(),
  body("dateTo").optional().isISO8601(),
  validate,
];

exports.validateMutation = [
  body("type").isIn(["TRANSFER", "PAYMENT", "TOPUP", "OTHER"]),
  body("amount").isDecimal(),
  body("toAccount").notEmpty(),
  validate,
];
