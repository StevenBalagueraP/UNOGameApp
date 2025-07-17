export function errorHandlerMiddleware(err, req, res, next) {
    console.error("Error occurred:", err);
    const status = err.status || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({
        status: false,
        message: message
    });
}