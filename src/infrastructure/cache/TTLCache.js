export class TTLCache {
    constructor(max = 50, ttl = 30000) {
        this.max = max;
        this.ttl = ttl;
        this.cache = new Map();
    }

    _isExpired(entry) {
        return Date.now() > entry.expiresAt;
    }

    get(key) {
        if (!this.cache.has(key)) return null;
        const entry = this.cache.get(key);
        if (this._isExpired(entry)) {
            this.cache.delete(key);
            return null;
        }
        entry.expiresAt = Date.now() + this.ttl;
        return entry.value;
    }

    set(key, value) {
        if (this.cache.size >= this.max) {
            for (const [k, entry] of this.cache) {
                if (this._isExpired(entry)) {
                    this.cache.delete(k);
                    break;
                }
            }
            if (this.cache.size >= this.max) {
                const firstKey = this.cache.keys().next().value;
                this.cache.delete(firstKey);
            }
        }
        this.cache.set(key, { value, expiresAt: Date.now() + this.ttl });
    }

    delete(key) {
        this.cache.delete(key);
    }

    clear() {
        this.cache.clear();
    }
}
