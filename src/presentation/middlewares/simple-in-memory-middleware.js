const cache = new Map();
const CACHE_TTL = parseInt(process.env.CACHE_TTL_MS) || 30000;

export const cacheMiddleware = (req, res, next) => {
    if (req.method !== 'GET') return next();

    const key = req.originalUrl;
    const cached = cache.get(key);

    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return res.json(cached.data);
    }

    const originalJson = res.json.bind(res);
    res.json = (body) => {
        cache.set(key, { data: body, timestamp: Date.now() });
        originalJson(body);
    };

    next();
};
