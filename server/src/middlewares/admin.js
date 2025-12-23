const { errorResponse } = require("../utils/response");

exports.requireAdmin = (req, res, next) => {
  if (!req.user) {
    return errorResponse(res, "Authentication required", 401);
  }

  if (req.user.role !== "ADMIN") {
    return errorResponse(res, "Admin access required", 403);
  }

  next();
};

