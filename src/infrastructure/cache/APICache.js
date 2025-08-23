export class APICache {
    constructor() {
        this.cache = new Map();
        this.states = {
            FRESH: 'fresh',
            STALE: 'stale',
            EXPIRED: 'expired',
            REFRESHING: 'refreshing'
        };
    }

    setResult(endpoint, data, cacheDuration, refreshThreshold) {
        const now = Date.now();
        this.cache.set(endpoint, {
            data,
            expiresAt: now + cacheDuration,
            refreshThreshold: now + refreshThreshold,
            state: this.states.FRESH
        });
    }

    getResult(endpoint) {
        if (!this.cache.has(endpoint)) return null;
        const entry = this.cache.get(endpoint);
        const now = Date.now();

        if (now > entry.expiresAt) {
            entry.state = this.states.EXPIRED;
            return null;
        }
        if (now > entry.refreshThreshold && entry.state === this.states.FRESH) {
            entry.state = this.states.STALE;
            this._initiateRefresh(endpoint);
        }

        return { data: entry.data, state: entry.state };
    }

    forceRefresh(endpoint) {
        if (this.cache.has(endpoint)) {
            this.cache.get(endpoint).state = this.states.REFRESHING;
        }
    }

    scheduleRefresh() {
        const now = Date.now();
        for (const [endpoint, entry] of this.cache) {
            if (now > entry.expiresAt) entry.state = this.states.EXPIRED;
            else if (now > entry.refreshThreshold && entry.state === this.states.FRESH) {
                entry.state = this.states.STALE;
                this._initiateRefresh(endpoint);
            }
        }
    }

    _initiateRefresh(endpoint) {
        const entry = this.cache.get(endpoint);
        entry.state = this.states.REFRESHING;
        setTimeout(() => {
            if (!this.cache.has(endpoint)) return;
            const refreshedEntry = this.cache.get(endpoint);
            refreshedEntry.state = this.states.FRESH;
            refreshedEntry.data = `refreshed_${refreshedEntry.data}`;
            const now = Date.now();
            refreshedEntry.expiresAt = now + 5000;
            refreshedEntry.refreshThreshold = now + 3000;
        }, 100);
    }

    getEndpointStates() {
        const states = {};
        for (const [endpoint, entry] of this.cache) {
            states[endpoint] = entry.state;
        }
        return states;
    }
}
