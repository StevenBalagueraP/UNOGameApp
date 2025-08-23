export class AuthTokenCache {
    constructor() {
        this.tokens = new Map();
    }

    createToken(userId, duration) {
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 8);
        const token = `${userId}_${timestamp}_${randomString}`;
        const expiresAt = Date.now() + duration;
        this.tokens.set(token, { userId, expiresAt });
        return token;
    }

    validateToken(token) {
        if (!this.tokens.has(token)) return null;
        const tokenData = this.tokens.get(token);
        if (Date.now() > tokenData.expiresAt) {
            this.tokens.delete(token);
            return null;
        }
        return tokenData.userId;
    }

    renewToken(token, newDuration) {
        if (!this.tokens.has(token)) return false;
        const tokenData = this.tokens.get(token);
        if (Date.now() > tokenData.expiresAt) {
            this.tokens.delete(token);
            return false;
        }
        tokenData.expiresAt = Date.now() + newDuration;
        return true;
    }

    revokeToken(token) {
        return this.tokens.delete(token);
    }

    getActiveTokens() {
        const now = Date.now();
        let activeCount = 0;
        for (const [token, tokenData] of this.tokens) {
            if (now <= tokenData.expiresAt) activeCount++;
            else this.tokens.delete(token);
        }
        return activeCount;
    }
}
