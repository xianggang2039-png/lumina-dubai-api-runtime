"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OtpService", {
    enumerable: true,
    get: function() {
        return OtpService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
const _schema = require("../../database/schema");
const _phone = require("./phone");
const _notifyservice = require("./notify.service");
const _marketplaceinterface = require("../../../shared/marketplace.interface");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
const MAX_ATTEMPTS = 5;
const RESEND_COOLDOWN_SEC = 60;
const VERIFY_TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2h
// 复用现有客户令牌的本地密钥；允许 env 覆盖。密钥只读环境变量。
const TOKEN_SECRET = process.env.JWT_SECRET || 'lumina-secret';
function hashCode(phone, code) {
    return _crypto.createHash('sha256').update(`${phone}|${code}`).digest('hex');
}
function base64url(buf) {
    return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
let OtpService = class OtpService {
    async requestOtp(dto) {
        const phone = (0, _phone.normalizePhone)(dto.phone);
        if (!phone) throw new _common.BadRequestException('手机号格式不正确');
        const purpose = dto.purpose || 'publish';
        // 同一号码 60 秒内不可重复发送
        const cooldownCutoff = new Date(Date.now() - RESEND_COOLDOWN_SEC * 1000);
        const recent = await this.db.select({
            createdAt: _schema.phoneOtps.createdAt
        }).from(_schema.phoneOtps).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.phoneOtps.phone, phone), (0, _drizzleorm.eq)(_schema.phoneOtps.purpose, purpose), (0, _drizzleorm.isNull)(_schema.phoneOtps.consumedAt), (0, _drizzleorm.gt)(_schema.phoneOtps.createdAt, cooldownCutoff))).orderBy((0, _drizzleorm.desc)(_schema.phoneOtps.createdAt)).limit(1);
        if (recent.length > 0) {
            throw new _common.HttpException('验证码发送过于频繁，请 60 秒后再试', _common.HttpStatus.TOO_MANY_REQUESTS);
        }
        const code = String(Math.floor(100000 + Math.random() * 900000));
        const requestId = _crypto.randomUUID();
        const expiresAt = new Date(Date.now() + _marketplaceinterface.OTP_TTL_SECONDS * 1000);
        const notifyResult = await this.notify.sendOtp(phone, code, purpose);
        await this.db.insert(_schema.phoneOtps).values({
            requestId,
            phone,
            codeHash: hashCode(phone, code),
            purpose,
            channel: notifyResult.channel,
            attempts: 0,
            delivered: notifyResult.delivered,
            fallback: notifyResult.fallback,
            expiresAt
        });
        return {
            requestId,
            channel: notifyResult.channel,
            expiresInSec: _marketplaceinterface.OTP_TTL_SECONDS,
            delivered: notifyResult.delivered,
            fallback: notifyResult.fallback
        };
    }
    async verifyOtp(dto) {
        const phone = (0, _phone.normalizePhone)(dto.phone);
        if (!phone) throw new _common.BadRequestException('手机号格式不正确');
        const code = String(dto.code || '').trim();
        if (!/^\d{6}$/.test(code)) throw new _common.BadRequestException('验证码为 6 位数字');
        const rows = await this.db.select().from(_schema.phoneOtps).where((0, _drizzleorm.eq)(_schema.phoneOtps.requestId, dto.requestId)).limit(1);
        if (rows.length === 0) throw new _common.BadRequestException('验证码请求不存在，请重新获取');
        const row = rows[0];
        if (!(0, _phone.samePhone)(row.phone, phone)) throw new _common.BadRequestException('手机号与验证码请求不匹配');
        if (row.consumedAt) throw new _common.BadRequestException('验证码已使用，请重新获取');
        if (row.expiresAt.getTime() < Date.now()) throw new _common.BadRequestException('验证码已过期，请重新获取');
        if (row.attempts >= MAX_ATTEMPTS) throw new _common.HttpException('尝试次数过多，请重新获取验证码', _common.HttpStatus.TOO_MANY_REQUESTS);
        const expected = hashCode(phone, code);
        const ok = _crypto.timingSafeEqual(Buffer.from(row.codeHash), Buffer.from(expected));
        if (!ok) {
            await this.db.update(_schema.phoneOtps).set({
                attempts: row.attempts + 1
            }).where((0, _drizzleorm.eq)(_schema.phoneOtps.id, row.id));
            throw new _common.BadRequestException(`验证码错误，剩余 ${MAX_ATTEMPTS - row.attempts - 1} 次尝试机会`);
        }
        await this.db.update(_schema.phoneOtps).set({
            consumedAt: new Date()
        }).where((0, _drizzleorm.eq)(_schema.phoneOtps.id, row.id));
        const verifyToken = this.issueVerifyToken(phone, row.purpose);
        const expiresAt = new Date(Date.now() + VERIFY_TOKEN_TTL_MS);
        return {
            verified: true,
            verifyToken,
            expiresAt: expiresAt.toISOString()
        };
    }
    /** 签发短期 verifyToken（不绑定长期账号） */ issueVerifyToken(phone, purpose) {
        const payload = {
            sub: phone,
            purpose,
            iat: Date.now(),
            exp: Date.now() + VERIFY_TOKEN_TTL_MS
        };
        const payloadB64 = base64url(Buffer.from(JSON.stringify(payload)));
        const sig = _crypto.createHmac('sha256', TOKEN_SECRET).update(payloadB64).digest();
        return `${payloadB64}.${base64url(sig)}`;
    }
    /** 校验 verifyToken，返回手机号；无效/过期返回 null */ verifyVerifyToken(token) {
        if (!token) return null;
        const parts = token.split('.');
        if (parts.length !== 2) return null;
        const [payloadB64, sigB64] = parts;
        try {
            const expectedSig = base64url(_crypto.createHmac('sha256', TOKEN_SECRET).update(payloadB64).digest());
            const a = Buffer.from(sigB64);
            const b = Buffer.from(expectedSig);
            if (a.length !== b.length || !_crypto.timingSafeEqual(a, b)) return null;
            const payload = JSON.parse(Buffer.from(payloadB64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());
            if (!payload.sub || !payload.exp || payload.exp < Date.now()) return null;
            return {
                phone: (0, _phone.normalizePhone)(payload.sub),
                purpose: payload.purpose || 'publish'
            };
        } catch  {
            return null;
        }
    }
    constructor(db, notify){
        this.db = db;
        this.notify = notify;
        this.logger = new _common.Logger(OtpService.name);
    }
};
OtpService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase,
        typeof _notifyservice.NotifyService === "undefined" ? Object : _notifyservice.NotifyService
    ])
], OtpService);

//# sourceMappingURL=otp.service.js.map