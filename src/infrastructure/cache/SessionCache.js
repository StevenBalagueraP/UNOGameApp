export class SessionCache {
    constructor() {
        this.sessions = new Map();
        this.cleanupInterval = null;
        this.sessionCounter = 0;
    }

    createSession(userId, maxInactiveTime, absoluteTimeout) {
        const sessionId = `session_${++this.sessionCounter}_${Date.now()}`;
        const now = Date.now();
        this.sessions.set(sessionId, {
            userId,
            lastAccess: now,
            createdAt: now,
            maxInactiveTime,
            absoluteTimeout: now + absoluteTimeout
        });
        return sessionId;
    }

    touchSession(sessionId) {
        if (!this.sessions.has(sessionId)) return false;
        const session = this.sessions.get(sessionId);
        const now = Date.now();
        if (now > session.absoluteTimeout) {
            this.sessions.delete(sessionId);
            return false;
        }
        session.lastAccess = now;
        return true;
    }

    getSession(sessionId) {
        if (!this.sessions.has(sessionId)) return null;
        const session = this.sessions.get(sessionId);
        const now = Date.now();
        if (now > session.absoluteTimeout || now - session.lastAccess > session.maxInactiveTime) {
            this.sessions.delete(sessionId);
            return null;
        }
        session.lastAccess = now;
        return {
            userId: session.userId,
            lastAccess: session.lastAccess,
            createdAt: session.createdAt
        };
    }

    scheduledCleanup(interval) {
        if (this.cleanupInterval) clearInterval(this.cleanupInterval);
        this.cleanupInterval = setInterval(() => this._performCleanup(), interval);
    }

    _performCleanup() {
        const now = Date.now();
        for (const [id, s] of this.sessions) {
            if (now > s.absoluteTimeout || now - s.lastAccess > s.maxInactiveTime) {
                this.sessions.delete(id);
            }
        }
    }

    stopCleanup() {
        if (this.cleanupInterval) {
            clearInterval(this.cleanupInterval);
            this.cleanupInterval = null;
        }
    }
}
