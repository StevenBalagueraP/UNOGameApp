import requestTrackingModel from "../../infrastructure/models/request-tracking-model.js";

export function trackingMiddleware(req, res, next) {
    const start = Date.now();

    res.on("finish", async () => {
        const duration = Date.now() - start;
        try {
            await requestTrackingModel.create({
                endpointAccess: req.originalUrl,
                requestMethod: req.method,
                statusCode: res.statusCode,
                responseTimeMs: duration,
                timestamp: new Date(),
                userId: req.user?.idUser || null 
            });
        } catch (err) {
            console.error("Error saving tracking", err.message);
        }
    });

    next();
}
