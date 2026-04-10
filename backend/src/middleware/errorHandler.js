// Global error handler
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body." });
  }

  res.status(500).json({ error: "An unexpected server error occurred." });
};

module.exports = errorHandler;
