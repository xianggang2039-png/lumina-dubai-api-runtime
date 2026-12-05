/**
 * 进程内固定窗口限流（默认内存计数，满足单实例 Render 部署）。
 * 窗口内计数超限即拒绝；窗口到期自动重置。
 */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InMemoryRateLimiter", {
    enumerable: true,
    get: function() {
        return InMemoryRateLimiter;
    }
});
let InMemoryRateLimiter = class InMemoryRateLimiter {
    check(key) {
        const now = Date.now();
        const existing = this.buckets.get(key);
        if (!existing || existing.resetAt <= now) {
            const resetAt = now + this.windowMs;
            this.buckets.set(key, {
                count: 1,
                resetAt
            });
            return {
                allowed: true,
                remaining: this.limit - 1,
                resetAt,
                limit: this.limit
            };
        }
        if (existing.count >= this.limit) {
            return {
                allowed: false,
                remaining: 0,
                resetAt: existing.resetAt,
                limit: this.limit
            };
        }
        existing.count += 1;
        return {
            allowed: true,
            remaining: this.limit - existing.count,
            resetAt: existing.resetAt,
            limit: this.limit
        };
    }
    constructor(limit, windowMs){
        this.limit = limit;
        this.windowMs = windowMs;
        this.buckets = new Map();
    }
};

//# sourceMappingURL=rate-limit.js.map