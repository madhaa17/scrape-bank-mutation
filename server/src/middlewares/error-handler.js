exports.errorHandler = (err, req, res, next) => {
  console.error("Error:", err);
  console.error("Error Stack:", err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  // Use consistent response format
  res.status(statusCode).json({
    success: false,
    message: message,
    ...(process.env.NODE_ENV === "development" && { 
      stack: err.stack,
      error: err.toString()
    }),
  });
};

exports.notFoundHandler = (req, res) => {
  res.status(404).json({ error: "Route not found" });
};
