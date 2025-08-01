export default function errorHandler(err, req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: err.message || "Internal Server Error"
  });
}
