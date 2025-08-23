export class TempFileCache {
    constructor() {
        this.files = new Map();
        this.maxSizeMB = 100;
        this.currentSizeMB = 0;
        this.policies = { TIME_BASED: 'time-based', ACCESS_BASED: 'access-based', SIZE_BASED: 'size-based' };
    }

    storeFile(filename, content, policy) {
        const fileSize = this._calculateSize(content);
        const fileData = {
            content,
            policy: policy.type,
            createdAt: Date.now(),
            accessCount: 0,
            size: fileSize,
            expiresAt: policy.type === this.policies.TIME_BASED ? Date.now() + policy.value : null,
            maxAccess: policy.type === this.policies.ACCESS_BASED ? policy.value : null
        };

        if (this.files.has(filename)) this.currentSizeMB -= this.files.get(filename).size;

        this.files.set(filename, fileData);
        this.currentSizeMB += fileSize;

        if (this.currentSizeMB > this.maxSizeMB) this._cleanupBySize();
    }

    getFile(filename) {
        if (!this.files.has(filename)) return null;
        const file = this.files.get(filename);
        const now = Date.now();

        if (file.policy === this.policies.TIME_BASED && now > file.expiresAt) {
            this.currentSizeMB -= file.size;
            this.files.delete(filename);
            return null;
        }

        if (file.policy === this.policies.ACCESS_BASED) {
            file.accessCount++;
            if (file.accessCount > file.maxAccess) {
                this.currentSizeMB -= file.size;
                this.files.delete(filename);
                return null;
            }
        }

        return file.content;
    }

    _cleanupBySize() {
        const filesByAge = Array.from(this.files.entries()).sort(([,a], [,b]) => a.createdAt - b.createdAt);
        while (this.currentSizeMB > this.maxSizeMB && filesByAge.length > 0) {
            const [filename, file] = filesByAge.shift();
            this.currentSizeMB -= file.size;
            this.files.delete(filename);
        }
    }

    _calculateSize(content) {
        return Math.max(0.1, content.length / (1024 * 1024));
    }
}
