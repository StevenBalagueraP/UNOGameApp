import { LRUCache } from '../../infrastructure/cache/LRUCache.js';

const cache = new LRUCache(100); 

export const cacheLRUMiddleware = (req, res, next) => {
    const key = req.originalUrl;

    if (req.method !== 'GET') {
        return next();
    }

    const cached = cache.get(key);
    if (cached) {
        console.log(`[CACHE HIT] ${key}`);
        return res.json(cached);
    }

    const originalJson = res.json.bind(res);
    res.json = (body) => {
        cache.set(key, body);
        console.log(`[CACHE MISS] ${key}`);
        originalJson(body);
    };

    next();
};

