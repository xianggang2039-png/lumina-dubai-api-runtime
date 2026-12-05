"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthService", {
    enumerable: true,
    get: function() {
        return AuthService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _bcryptjs = /*#__PURE__*/ _interop_require_wildcard(require("bcryptjs"));
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
const _schema = require("../../database/schema");
const _apiinterface = require("../../../shared/api.interface");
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
function mapCustomerRow(row) {
    return {
        id: row.id,
        email: row.email,
        phone: row.phone ?? '',
        fullName: row.fullName,
        status: _apiinterface.CUSTOMER_STATUSES.includes(row.status) ? row.status : 'active',
        totalSpentAed: String(row.totalSpentAed),
        orderCount: row.orderCount,
        countryCode: row.countryCode ?? '971',
        memberLevelId: row.memberLevelId ?? null,
        createdAt: row.createdAt.toISOString()
    };
}
let AuthService = class AuthService {
    async register(dto) {
        const email = (dto.email || '').trim().toLowerCase();
        const rawPhone = (dto.phone || '').trim();
        if (!email && !rawPhone || !dto.password || !dto.fullName) {
            throw new _common.BadRequestException('手机号（或邮箱）、密码和姓名不能为空');
        }
        if (dto.password.length < 6) {
            throw new _common.BadRequestException('密码至少6位');
        }
        // 手机号统一存储为国际格式；显式 +/00 前缀保留原国家码，否则默认区号 971
        const countryCode = dto.countryCode && dto.countryCode.trim() ? dto.countryCode.trim().replace(/^\+/, '') : '971';
        const explicitIntl = /^\s*(\+|00)/.test(rawPhone);
        let phoneDigits = rawPhone.replace(/^\s*\+/, '').replace(/^00/, '').replace(/[^0-9]/g, '');
        // 兼容本地写法 05xxxxxxxx：去掉前导 0 后再拼国际区号，避免存成 97105...
        if (!explicitIntl && phoneDigits.startsWith('0')) phoneDigits = phoneDigits.slice(1);
        const phone = !phoneDigits ? '' : explicitIntl ? phoneDigits : phoneDigits.startsWith(countryCode) ? phoneDigits : `${countryCode}${phoneDigits}`;
        const finalEmail = email || `${phone}@lumina.ae`;
        const existing = await this.db.select({
            id: _schema.customers.id
        }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.email, finalEmail));
        if (existing.length > 0) {
            throw new _common.ConflictException('该账号已注册');
        }
        if (phone) {
            const existingPhone = await this.db.select({
                id: _schema.customers.id
            }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.phone, phone));
            if (existingPhone.length > 0) {
                throw new _common.ConflictException('该手机号已注册');
            }
        }
        const passwordHash = await _bcryptjs.hash(dto.password, 10);
        const inserted = await this.db.insert(_schema.customers).values({
            email: finalEmail,
            phone: phone || null,
            passwordHash,
            fullName: dto.fullName,
            countryCode
        }).returning({
            id: _schema.customers.id,
            email: _schema.customers.email,
            phone: _schema.customers.phone,
            fullName: _schema.customers.fullName,
            status: _schema.customers.status,
            totalSpentAed: _schema.customers.totalSpentAed,
            orderCount: _schema.customers.orderCount,
            countryCode: _schema.customers.countryCode,
            createdAt: _schema.customers.createdAt
        });
        const customer = mapCustomerRow(inserted[0]);
        const token = this.generateToken(customer.id);
        return {
            customer,
            token
        };
    }
    async login(dto) {
        const identifier = (dto.email || '').trim().toLowerCase();
        if (!identifier || !dto.password) {
            throw new _common.BadRequestException('手机号/邮箱和密码不能为空');
        }
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
        let rows;
        if (isEmail) {
            rows = await this.db.select({
                id: _schema.customers.id,
                email: _schema.customers.email,
                phone: _schema.customers.phone,
                fullName: _schema.customers.fullName,
                status: _schema.customers.status,
                totalSpentAed: _schema.customers.totalSpentAed,
                orderCount: _schema.customers.orderCount,
                passwordHash: _schema.customers.passwordHash,
                createdAt: _schema.customers.createdAt
            }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.email, identifier));
        } else {
            // 手机号登录：兼容带/不带国际区号(默认971)、带+/00前缀、本地 05 开头等各种写法
            let digits = identifier.replace(/^\+/, '').replace(/^00/, '').replace(/[^0-9]/g, '');
            if (digits.startsWith('0')) digits = digits.slice(1);
            const variants = [
                identifier,
                digits,
                digits.startsWith('971') ? digits.slice(3) : `971${digits}`,
                `+${digits}`
            ];
            rows = await this.db.select({
                id: _schema.customers.id,
                email: _schema.customers.email,
                phone: _schema.customers.phone,
                fullName: _schema.customers.fullName,
                status: _schema.customers.status,
                totalSpentAed: _schema.customers.totalSpentAed,
                orderCount: _schema.customers.orderCount,
                passwordHash: _schema.customers.passwordHash,
                createdAt: _schema.customers.createdAt
            }).from(_schema.customers).where((0, _drizzleorm.inArray)(_schema.customers.phone, [
                ...new Set(variants)
            ]));
        }
        if (rows.length === 0) {
            throw new _common.UnauthorizedException('手机号/邮箱或密码错误');
        }
        const row = rows[0];
        // 后台停用的账号不允许登录
        if (row.status && row.status !== 'active') {
            throw new _common.UnauthorizedException('该账号已被停用，请联系客服');
        }
        const valid = await _bcryptjs.compare(dto.password, row.passwordHash);
        if (!valid) {
            throw new _common.UnauthorizedException('手机号/邮箱或密码错误');
        }
        const customer = mapCustomerRow(row);
        const token = this.generateToken(customer.id);
        return {
            customer,
            token
        };
    }
    async getCustomerById(id) {
        const rows = await this.db.select({
            id: _schema.customers.id,
            email: _schema.customers.email,
            phone: _schema.customers.phone,
            fullName: _schema.customers.fullName,
            status: _schema.customers.status,
            totalSpentAed: _schema.customers.totalSpentAed,
            orderCount: _schema.customers.orderCount,
            createdAt: _schema.customers.createdAt
        }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.id, id));
        if (rows.length === 0) return null;
        return mapCustomerRow(rows[0]);
    }
    // ── 找回密码：注册手机号 → 生成一次性重置链接（可经 WhatsApp 发送） ──
    async forgotPassword(identifier) {
        const raw = (identifier || '').trim();
        if (!raw) throw new _common.BadRequestException('请输入注册手机号或邮箱');
        const phoneNorm = raw.replace(/[^0-9+]/g, '');
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw);
        let rows;
        if (isEmail) {
            rows = await this.db.select({
                id: _schema.customers.id,
                email: _schema.customers.email,
                phone: _schema.customers.phone
            }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.email, raw.toLowerCase()));
        } else {
            const withoutPlus = phoneNorm.replace(/^\+/, '');
            rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, email, phone FROM customers
            WHERE phone = ${raw} OR phone = ${'+' + withoutPlus} OR phone = ${withoutPlus}
            LIMIT 1`);
        }
        if (rows.length === 0) {
            throw new _common.NotFoundException('未找到该账号，请确认注册时使用的手机号');
        }
        const row = rows[0];
        const token = _crypto.randomBytes(32).toString('hex');
        const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
        await this.db.execute((0, _drizzleorm.sql)`UPDATE customers SET reset_token = ${token}, reset_token_expires = ${expires.toISOString()}
          WHERE id = ${row.id}`);
        const baseUrl = 'https://adult-sexual-products.web.app';
        const resetUrl = `${baseUrl}/reset-password?token=${token}&type=customer`;
        const phone = row.phone || null;
        let waLink = null;
        if (phone) {
            const text = encodeURIComponent(`Lumina Dubai 密码重置链接（24小时内有效）：${resetUrl}`);
            waLink = `https://wa.me/${phone.replace(/^\+/, '')}?text=${text}`;
        }
        return {
            ok: true,
            resetUrl,
            waLink,
            phone
        };
    }
    async resetPassword(token, newPassword) {
        if (!token || !newPassword || newPassword.length < 6) {
            throw new _common.BadRequestException('重置链接无效或密码至少6位');
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM customers
          WHERE reset_token = ${token} AND reset_token_expires > ${new Date().toISOString()}
          LIMIT 1`);
        if (rows.length === 0) {
            throw new _common.BadRequestException('重置链接已失效，请重新获取');
        }
        const passwordHash = await _bcryptjs.hash(newPassword, 10);
        await this.db.execute((0, _drizzleorm.sql)`UPDATE customers SET password_hash = ${passwordHash}, reset_token = NULL, reset_token_expires = NULL
          WHERE id = ${rows[0].id}`);
        return {
            ok: true
        };
    }
    // 后台直接修改客户密码（管理员操作）
    async adminResetCustomerPassword(customerId, newPassword) {
        if (!newPassword || newPassword.length < 6) {
            throw new _common.BadRequestException('密码至少6位');
        }
        const existing = await this.db.select({
            id: _schema.customers.id
        }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.id, customerId));
        if (existing.length === 0) {
            throw new _common.NotFoundException('客户不存在');
        }
        const passwordHash = await _bcryptjs.hash(newPassword, 10);
        await this.db.update(_schema.customers).set({
            passwordHash
        }).where((0, _drizzleorm.eq)(_schema.customers.id, customerId));
        return {
            ok: true
        };
    }
    /** 供其它模块（如 Connect 子站 SSO）签发同一套客户登录态 */ issueToken(customerId) {
        return this.generateToken(customerId);
    }
    generateToken(customerId) {
        const payload = Buffer.from(JSON.stringify({
            sub: customerId,
            iat: Date.now()
        })).toString('base64');
        const sig = Buffer.from(customerId + ':lumina-secret').toString('base64');
        return `${payload}.${sig}`;
    }
    verifyToken(token) {
        try {
            const [payloadB64] = token.split('.');
            const payload = JSON.parse(Buffer.from(payloadB64, 'base64').toString());
            return payload.sub;
        } catch  {
            return null;
        }
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(AuthService.name);
    }
};
AuthService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], AuthService);

//# sourceMappingURL=auth.service.js.map