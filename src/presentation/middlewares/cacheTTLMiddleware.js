import { TTLCache } from '../../infrastructure/cache/TTLCache.js';

const cache = new TTLCache(100, 30000); 

export const cacheTTLMiddleware = (req, res, next) => {
    const key = req.originalUrl;

    const cached = cache.get(key);
    if (cached) return res.json(cached);

    const originalJson = res.json.bind(res);
    res.json = (body) => {
        cache.set(key, body);
        originalJson(body);
    };

    next();
};
