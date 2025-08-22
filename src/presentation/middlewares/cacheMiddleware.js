export function createCacheMiddleware({ max = 50, maxAge = 30000 } = {}) {
    const cache = new Map();
    const now = () => Date.now();
  
    const shouldCache = (req) => req.method === 'GET' || req.method === 'HEAD';
  
    return (req, res, next) => {
      if (!shouldCache(req)) return next();
  
      const key = `${req.method}:${req.originalUrl}`;
      console.log(`[CACHE CHECK] ${key}`);

      const hit = cache.get(key);
      if (hit) {
        if (now() < hit.expireAt) {
          hit.expireAt = now() + maxAge;
          cache.delete(key);
          cache.set(key, hit);
  
          console.log(`[CACHE HIT] ${key}`);
  
          if (hit.status === 204) return res.sendStatus(204);
  
          if (hit.headers && hit.headers['content-type']) {
            res.set('Content-Type', hit.headers['content-type']);
          }
          res.status(hit.status);
          return hit.isJson ? res.json(hit.data) : res.send(hit.data);
        }
        cache.delete(key);
      }

      const originalJson = res.json.bind(res);
      const originalSend = res.send.bind(res);
  
      const store = (body, isJson) => {
        const status = res.statusCode;

        if (status >= 200 && status < 300) {
          if (cache.size >= max) {
            const oldestKey = cache.keys().next().value;
            cache.delete(oldestKey);
            console.log(`[CACHE EVICT] ${oldestKey}`);
          }
  
          const headers = { 'content-type': res.get('Content-Type') };
          cache.set(key, {
            data: body,
            status,
            isJson,
            headers,
            expireAt: now() + maxAge,
          });
  
          console.log(`[CACHE STORE] ${key}`);
        }
  
        return body;
      };
  
      res.json = (body) => originalJson(store(body, true));
      res.send = (body) => originalSend(store(body, false));
  
      next();
    };
  }
  