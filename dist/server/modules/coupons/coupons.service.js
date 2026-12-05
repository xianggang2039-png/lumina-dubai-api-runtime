"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CouponsService", {
    enumerable: true,
    get: function() {
        return CouponsService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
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
let CouponsService = class CouponsService {
    async findList(params) {
        const page = params.page ?? 1;
        const pageSize = params.pageSize ?? 12;
        const offset = (page - 1) * pageSize;
        const conditions = [];
        if (params.search) {
            const searchLower = `%${params.search.toLowerCase()}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.coupons.code, searchLower), (0, _drizzleorm.ilike)(_schema.coupons.nameEn, searchLower), (0, _drizzleorm.ilike)(_schema.coupons.nameZh, searchLower), (0, _drizzleorm.ilike)(_schema.coupons.nameAr, searchLower)));
        }
        if (params.isActive !== undefined) {
            conditions.push((0, _drizzleorm.eq)(_schema.coupons.isActive, params.isActive));
        }
        if (params.type) {
            conditions.push((0, _drizzleorm.eq)(_schema.coupons.type, params.type));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.coupons).where(whereClause);
        const rows = await this.db.select({
            id: _schema.coupons.id,
            code: _schema.coupons.code,
            nameEn: _schema.coupons.nameEn,
            nameZh: _schema.coupons.nameZh,
            nameAr: _schema.coupons.nameAr,
            type: _schema.coupons.type,
            value: _schema.coupons.value,
            minSpendAed: _schema.coupons.minSpendAed,
            maxDiscountAed: _schema.coupons.maxDiscountAed,
            totalUsageLimit: _schema.coupons.totalUsageLimit,
            perCustomerLimit: _schema.coupons.perCustomerLimit,
            validFrom: _schema.coupons.validFrom,
            validTo: _schema.coupons.validTo,
            isActive: _schema.coupons.isActive,
            usedCount: _schema.coupons.usedCount,
            descriptionEn: _schema.coupons.descriptionEn,
            descriptionZh: _schema.coupons.descriptionZh,
            descriptionAr: _schema.coupons.descriptionAr,
            createdAt: _schema.coupons.createdAt
        }).from(_schema.coupons).where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.coupons.createdAt)).limit(pageSize).offset(offset);
        const items = rows.map((row)=>this.mapRowToCoupon(row));
        return {
            items,
            total: Number(total),
            page,
            pageSize
        };
    }
    async findOne(id) {
        const rows = await this.db.select({
            id: _schema.coupons.id,
            code: _schema.coupons.code,
            nameEn: _schema.coupons.nameEn,
            nameZh: _schema.coupons.nameZh,
            nameAr: _schema.coupons.nameAr,
            type: _schema.coupons.type,
            value: _schema.coupons.value,
            minSpendAed: _schema.coupons.minSpendAed,
            maxDiscountAed: _schema.coupons.maxDiscountAed,
            totalUsageLimit: _schema.coupons.totalUsageLimit,
            perCustomerLimit: _schema.coupons.perCustomerLimit,
            validFrom: _schema.coupons.validFrom,
            validTo: _schema.coupons.validTo,
            isActive: _schema.coupons.isActive,
            usedCount: _schema.coupons.usedCount,
            descriptionEn: _schema.coupons.descriptionEn,
            descriptionZh: _schema.coupons.descriptionZh,
            descriptionAr: _schema.coupons.descriptionAr,
            createdAt: _schema.coupons.createdAt
        }).from(_schema.coupons).where((0, _drizzleorm.eq)(_schema.coupons.id, id));
        if (rows.length === 0) {
            throw new _common.NotFoundException('优惠券不存在');
        }
        return this.mapRowToCoupon(rows[0]);
    }
    async create(dto) {
        const codeUpper = dto.code.toUpperCase();
        const inserted = await this.db.insert(_schema.coupons).values({
            code: codeUpper,
            nameEn: dto.nameEn,
            nameZh: dto.nameZh,
            nameAr: dto.nameAr,
            type: dto.type,
            value: String(dto.value),
            minSpendAed: dto.minSpendAed !== undefined ? String(dto.minSpendAed) : '0',
            maxDiscountAed: dto.maxDiscountAed !== undefined ? String(dto.maxDiscountAed) : null,
            totalUsageLimit: Number(dto.totalUsageLimit) > 0 ? Number(dto.totalUsageLimit) : null,
            perCustomerLimit: Number(dto.perCustomerLimit) > 0 ? Number(dto.perCustomerLimit) : 1,
            validFrom: dto.validFrom ? new Date(dto.validFrom) : null,
            validTo: this.parseValidTo(dto.validTo),
            isActive: dto.isActive ?? true,
            usedCount: 0,
            descriptionEn: dto.descriptionEn ?? null,
            descriptionZh: dto.descriptionZh ?? null,
            descriptionAr: dto.descriptionAr ?? null
        }).returning({
            id: _schema.coupons.id,
            code: _schema.coupons.code,
            nameEn: _schema.coupons.nameEn,
            nameZh: _schema.coupons.nameZh,
            nameAr: _schema.coupons.nameAr,
            type: _schema.coupons.type,
            value: _schema.coupons.value,
            minSpendAed: _schema.coupons.minSpendAed,
            maxDiscountAed: _schema.coupons.maxDiscountAed,
            totalUsageLimit: _schema.coupons.totalUsageLimit,
            perCustomerLimit: _schema.coupons.perCustomerLimit,
            validFrom: _schema.coupons.validFrom,
            validTo: _schema.coupons.validTo,
            isActive: _schema.coupons.isActive,
            usedCount: _schema.coupons.usedCount,
            descriptionEn: _schema.coupons.descriptionEn,
            descriptionZh: _schema.coupons.descriptionZh,
            descriptionAr: _schema.coupons.descriptionAr,
            createdAt: _schema.coupons.createdAt
        }).catch((error)=>{
            const code = this.extractPostgresErrorCode(error);
            if (code === '23505') {
                throw new _common.ConflictException('优惠券编码已存在');
            }
            throw error;
        });
        return this.mapRowToCoupon(inserted[0]);
    }
    async update(id, dto) {
        const patch = {};
        if (dto.code !== undefined) {
            patch.code = dto.code.toUpperCase();
        }
        if (dto.nameEn !== undefined) patch.nameEn = dto.nameEn;
        if (dto.nameZh !== undefined) patch.nameZh = dto.nameZh;
        if (dto.nameAr !== undefined) patch.nameAr = dto.nameAr;
        if (dto.type !== undefined) patch.type = dto.type;
        if (dto.value !== undefined) patch.value = String(dto.value);
        if (dto.minSpendAed !== undefined) {
            patch.minSpendAed = String(dto.minSpendAed);
        }
        if (dto.maxDiscountAed !== undefined) {
            patch.maxDiscountAed = String(dto.maxDiscountAed);
        }
        if (dto.totalUsageLimit !== undefined) {
            patch.totalUsageLimit = Number(dto.totalUsageLimit) > 0 ? Number(dto.totalUsageLimit) : null;
        }
        if (dto.perCustomerLimit !== undefined) {
            patch.perCustomerLimit = Number(dto.perCustomerLimit) > 0 ? Number(dto.perCustomerLimit) : 1;
        }
        if (dto.validFrom !== undefined) {
            patch.validFrom = dto.validFrom ? new Date(dto.validFrom) : null;
        }
        if (dto.validTo !== undefined) {
            patch.validTo = this.parseValidTo(dto.validTo);
        }
        if (dto.isActive !== undefined) patch.isActive = dto.isActive;
        if (dto.descriptionEn !== undefined) {
            patch.descriptionEn = dto.descriptionEn ?? null;
        }
        if (dto.descriptionZh !== undefined) {
            patch.descriptionZh = dto.descriptionZh ?? null;
        }
        if (dto.descriptionAr !== undefined) {
            patch.descriptionAr = dto.descriptionAr ?? null;
        }
        if (Object.keys(patch).length === 0) {
            return this.findOne(id);
        }
        const updated = await this.db.update(_schema.coupons).set(patch).where((0, _drizzleorm.eq)(_schema.coupons.id, id)).returning({
            id: _schema.coupons.id,
            code: _schema.coupons.code,
            nameEn: _schema.coupons.nameEn,
            nameZh: _schema.coupons.nameZh,
            nameAr: _schema.coupons.nameAr,
            type: _schema.coupons.type,
            value: _schema.coupons.value,
            minSpendAed: _schema.coupons.minSpendAed,
            maxDiscountAed: _schema.coupons.maxDiscountAed,
            totalUsageLimit: _schema.coupons.totalUsageLimit,
            perCustomerLimit: _schema.coupons.perCustomerLimit,
            validFrom: _schema.coupons.validFrom,
            validTo: _schema.coupons.validTo,
            isActive: _schema.coupons.isActive,
            usedCount: _schema.coupons.usedCount,
            descriptionEn: _schema.coupons.descriptionEn,
            descriptionZh: _schema.coupons.descriptionZh,
            descriptionAr: _schema.coupons.descriptionAr,
            createdAt: _schema.coupons.createdAt
        }).catch((error)=>{
            const code = this.extractPostgresErrorCode(error);
            if (code === '23505') {
                throw new _common.ConflictException('优惠券编码已存在');
            }
            throw error;
        });
        if (updated.length === 0) {
            throw new _common.NotFoundException('优惠券不存在');
        }
        return this.mapRowToCoupon(updated[0]);
    }
    async remove(id) {
        // 先清理发放记录，避免外键约束导致删除失败
        await this.db.delete(_schema.couponGrants).where((0, _drizzleorm.eq)(_schema.couponGrants.couponId, id)).catch(()=>undefined);
        const deleted = await this.db.delete(_schema.coupons).where((0, _drizzleorm.eq)(_schema.coupons.id, id)).returning({
            id: _schema.coupons.id
        });
        if (deleted.length === 0) {
            throw new _common.NotFoundException('优惠券不存在');
        }
    }
    async toggle(id, isActive) {
        const updated = await this.db.update(_schema.coupons).set({
            isActive
        }).where((0, _drizzleorm.eq)(_schema.coupons.id, id)).returning({
            id: _schema.coupons.id,
            code: _schema.coupons.code,
            nameEn: _schema.coupons.nameEn,
            nameZh: _schema.coupons.nameZh,
            nameAr: _schema.coupons.nameAr,
            type: _schema.coupons.type,
            value: _schema.coupons.value,
            minSpendAed: _schema.coupons.minSpendAed,
            maxDiscountAed: _schema.coupons.maxDiscountAed,
            totalUsageLimit: _schema.coupons.totalUsageLimit,
            perCustomerLimit: _schema.coupons.perCustomerLimit,
            validFrom: _schema.coupons.validFrom,
            validTo: _schema.coupons.validTo,
            isActive: _schema.coupons.isActive,
            usedCount: _schema.coupons.usedCount,
            descriptionEn: _schema.coupons.descriptionEn,
            descriptionZh: _schema.coupons.descriptionZh,
            descriptionAr: _schema.coupons.descriptionAr,
            createdAt: _schema.coupons.createdAt
        });
        if (updated.length === 0) {
            throw new _common.NotFoundException('优惠券不存在');
        }
        return this.mapRowToCoupon(updated[0]);
    }
    /** 只填日期时按当天 23:59:59 截止，避免当天零点就过期 */ parseValidTo(value) {
        if (!value) return null;
        if (value instanceof Date) return value;
        const raw = String(value).trim();
        if (!raw) return null;
        if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
            return new Date(`${raw}T23:59:59.999`);
        }
        const d = new Date(raw);
        return Number.isNaN(d.getTime()) ? null : d;
    }
    extractPostgresErrorCode(error) {
        let current = error;
        for(let depth = 0; depth < 4 && current && typeof current === 'object'; depth += 1){
            const { code, cause } = current;
            if (typeof code === 'string') return code;
            current = cause;
        }
        return undefined;
    }
    // ---- Grant coupons to customers ----
    async grant(couponId, customerId, phone) {
        const couponRows = await this.db.select({
            id: _schema.coupons.id
        }).from(_schema.coupons).where((0, _drizzleorm.eq)(_schema.coupons.id, couponId)).limit(1);
        if (couponRows.length === 0) {
            throw new _common.NotFoundException('优惠券不存在');
        }
        // 支持按手机号发给单个会员（后台客服手头通常只有号码）
        let targetCustomerId = customerId;
        if (!targetCustomerId && phone) {
            const digits = String(phone).replace(/[^\d]/g, '');
            if (!digits) {
                throw new _common.NotFoundException('手机号格式不对');
            }
            const found = await this.db.select({
                id: _schema.customers.id
            }).from(_schema.customers).where((0, _drizzleorm.sql)`replace(${_schema.customers.phone}, '+', '') like ${'%' + digits}`).limit(1);
            if (found.length === 0) {
                throw new _common.NotFoundException('没有找到这个手机号的会员');
            }
            targetCustomerId = found[0].id;
        }
        if (targetCustomerId) {
            const customerId = targetCustomerId;
            // Avoid duplicates
            const existing = await this.db.select({
                id: _schema.couponGrants.id
            }).from(_schema.couponGrants).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.couponGrants.couponId, couponId), (0, _drizzleorm.eq)(_schema.couponGrants.customerId, customerId), (0, _drizzleorm.eq)(_schema.couponGrants.status, 'granted'))).limit(1);
            if (existing.length === 0) {
                // 用显式列插入，避免依赖 coupon_grants 的审计列（老库可能没有这两列）
                await this.db.execute((0, _drizzleorm.sql)`insert into "coupon_grants" ("coupon_id", "customer_id") values (${couponId}, ${customerId}) on conflict do nothing`);
            }
            return {
                granted: existing.length === 0 ? 1 : 0
            };
        }
        // Grant to all active customers
        const customerRows = await this.db.select({
            id: _schema.customers.id
        }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.status, 'active'));
        if (customerRows.length === 0) {
            return {
                granted: 0
            };
        }
        const existingRows = await this.db.select({
            couponId: _schema.couponGrants.couponId,
            customerId: _schema.couponGrants.customerId
        }).from(_schema.couponGrants).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.couponGrants.couponId, couponId), (0, _drizzleorm.eq)(_schema.couponGrants.status, 'granted')));
        const existingSet = new Set(existingRows.map((r)=>`${r.couponId}:${r.customerId}`));
        const toInsert = customerRows.filter((c)=>!existingSet.has(`${couponId}:${c.id}`)).map((c)=>({
                couponId,
                customerId: c.id
            }));
        if (toInsert.length > 0) {
            // 同上：显式列插入，不写审计列
            const values = _drizzleorm.sql.join(toInsert.map((r)=>(0, _drizzleorm.sql)`(${r.couponId}, ${r.customerId})`), (0, _drizzleorm.sql)`, `);
            await this.db.execute((0, _drizzleorm.sql)`insert into "coupon_grants" ("coupon_id", "customer_id") values ${values} on conflict do nothing`);
        }
        return {
            granted: toInsert.length
        };
    }
    async listGrants(couponId) {
        const rows = await this.db.select({
            id: _schema.couponGrants.id,
            customerName: _schema.customers.fullName,
            customerPhone: _schema.customers.phone,
            status: _schema.couponGrants.status,
            usedAt: _schema.couponGrants.usedAt,
            createdAt: _schema.couponGrants.createdAt
        }).from(_schema.couponGrants).leftJoin(_schema.customers, (0, _drizzleorm.eq)(_schema.couponGrants.customerId, _schema.customers.id)).where((0, _drizzleorm.eq)(_schema.couponGrants.couponId, couponId)).orderBy((0, _drizzleorm.desc)(_schema.couponGrants.createdAt));
        return rows.map((r)=>({
                id: r.id,
                customerName: r.customerName ?? null,
                customerPhone: r.customerPhone ?? null,
                status: r.status,
                usedAt: r.usedAt ? r.usedAt.toISOString() : null,
                createdAt: r.createdAt.toISOString()
            }));
    }
    /** 核销：把一条发放记录标记为已使用，并累加券的使用次数 */ async redeemGrant(grantId) {
        const rows = await this.db.select({
            id: _schema.couponGrants.id,
            couponId: _schema.couponGrants.couponId,
            status: _schema.couponGrants.status
        }).from(_schema.couponGrants).where((0, _drizzleorm.eq)(_schema.couponGrants.id, grantId)).limit(1);
        if (rows.length === 0) {
            throw new _common.NotFoundException('这条券记录不存在');
        }
        if (rows[0].status === 'used') {
            throw new _common.ConflictException('这张券已经核销过了');
        }
        const now = new Date();
        const updated = await this.db.update(_schema.couponGrants).set({
            status: 'used',
            usedAt: now
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.couponGrants.id, grantId), (0, _drizzleorm.eq)(_schema.couponGrants.status, 'granted'))).returning({
            id: _schema.couponGrants.id
        });
        if (updated.length === 0) {
            throw new _common.ConflictException('这张券已经核销过了');
        }
        await this.db.update(_schema.coupons).set({
            usedCount: (0, _drizzleorm.sql)`${_schema.coupons.usedCount} + 1`
        }).where((0, _drizzleorm.eq)(_schema.coupons.id, rows[0].couponId));
        return {
            ok: true,
            couponId: rows[0].couponId,
            usedAt: now.toISOString()
        };
    }
    /**
   * 按券码核销：先校验券是否可用，再优先核销该会员手上的未使用券；
   * 若是没有发放记录的公共券码，则直接累加使用次数。
   */ async redeemByCode(code, phone) {
        const codeUpper = String(code || '').trim().toUpperCase();
        if (!codeUpper) {
            throw new _common.NotFoundException('请填写券码');
        }
        const couponRows = await this.db.select({
            id: _schema.coupons.id,
            code: _schema.coupons.code,
            nameZh: _schema.coupons.nameZh,
            nameEn: _schema.coupons.nameEn,
            isActive: _schema.coupons.isActive,
            validFrom: _schema.coupons.validFrom,
            validTo: _schema.coupons.validTo,
            usedCount: _schema.coupons.usedCount,
            totalUsageLimit: _schema.coupons.totalUsageLimit
        }).from(_schema.coupons).where((0, _drizzleorm.eq)(_schema.coupons.code, codeUpper)).limit(1);
        if (couponRows.length === 0) {
            throw new _common.NotFoundException('券码不存在');
        }
        const coupon = couponRows[0];
        const now = new Date();
        if (!coupon.isActive) {
            throw new _common.ConflictException('这张券已停用');
        }
        if (coupon.validFrom && now < coupon.validFrom) {
            throw new _common.ConflictException('这张券还没到生效时间');
        }
        if (coupon.validTo && now > coupon.validTo) {
            throw new _common.ConflictException('这张券已过期');
        }
        if (coupon.totalUsageLimit !== null && coupon.usedCount >= coupon.totalUsageLimit) {
            throw new _common.ConflictException('这张券的使用次数已用完');
        }
        // 找可核销的发放记录：有手机号则限定会员，否则取最早一张未使用的
        const grantConditions = [
            (0, _drizzleorm.eq)(_schema.couponGrants.couponId, coupon.id),
            (0, _drizzleorm.eq)(_schema.couponGrants.status, 'granted')
        ];
        let grantRows;
        if (phone) {
            const digits = String(phone).replace(/[^\d]/g, '');
            grantRows = await this.db.select({
                id: _schema.couponGrants.id,
                customerName: _schema.customers.fullName
            }).from(_schema.couponGrants).leftJoin(_schema.customers, (0, _drizzleorm.eq)(_schema.couponGrants.customerId, _schema.customers.id)).where((0, _drizzleorm.and)(...grantConditions, (0, _drizzleorm.sql)`replace(${_schema.customers.phone}, '+', '') like ${'%' + digits}`)).orderBy(_schema.couponGrants.createdAt).limit(1);
        } else {
            grantRows = await this.db.select({
                id: _schema.couponGrants.id,
                customerName: _schema.customers.fullName
            }).from(_schema.couponGrants).leftJoin(_schema.customers, (0, _drizzleorm.eq)(_schema.couponGrants.customerId, _schema.customers.id)).where((0, _drizzleorm.and)(...grantConditions)).orderBy(_schema.couponGrants.createdAt).limit(1);
        }
        if (grantRows.length > 0) {
            const grant = grantRows[0];
            await this.db.update(_schema.couponGrants).set({
                status: 'used',
                usedAt: now
            }).where((0, _drizzleorm.eq)(_schema.couponGrants.id, grant.id));
            await this.db.update(_schema.coupons).set({
                usedCount: (0, _drizzleorm.sql)`${_schema.coupons.usedCount} + 1`
            }).where((0, _drizzleorm.eq)(_schema.coupons.id, coupon.id));
            return {
                ok: true,
                couponId: coupon.id,
                code: coupon.code,
                name: coupon.nameZh || coupon.nameEn || coupon.code,
                grantId: grant.id,
                customerName: grant.customerName ?? null,
                usedAt: now.toISOString()
            };
        }
        // 没有任何未使用的发放记录：只有该券从未发放过个人券时，才允许直接核销公共券码
        const anyGrant = await this.db.select({
            id: _schema.couponGrants.id
        }).from(_schema.couponGrants).where((0, _drizzleorm.eq)(_schema.couponGrants.couponId, coupon.id)).limit(1);
        if (anyGrant.length > 0) {
            throw new _common.ConflictException(phone ? '这个会员手上没有未使用的该券' : '这张券是定向发放的，请填写会员手机号或从发放记录里核销');
        }
        await this.db.update(_schema.coupons).set({
            usedCount: (0, _drizzleorm.sql)`${_schema.coupons.usedCount} + 1`
        }).where((0, _drizzleorm.eq)(_schema.coupons.id, coupon.id));
        return {
            ok: true,
            couponId: coupon.id,
            code: coupon.code,
            name: coupon.nameZh || coupon.nameEn || coupon.code,
            grantId: null,
            customerName: null,
            usedAt: now.toISOString()
        };
    }
    mapRowToCoupon(row) {
        return {
            id: row.id,
            code: row.code,
            nameEn: row.nameEn,
            nameZh: row.nameZh,
            nameAr: row.nameAr,
            type: row.type,
            value: String(row.value),
            minSpendAed: String(row.minSpendAed),
            maxDiscountAed: row.maxDiscountAed !== null ? String(row.maxDiscountAed) : null,
            totalUsageLimit: row.totalUsageLimit,
            perCustomerLimit: row.perCustomerLimit,
            validFrom: row.validFrom ? row.validFrom.toISOString() : null,
            validTo: row.validTo ? row.validTo.toISOString() : null,
            isActive: row.isActive,
            usedCount: row.usedCount,
            descriptionEn: row.descriptionEn,
            descriptionZh: row.descriptionZh,
            descriptionAr: row.descriptionAr,
            createdAt: row.createdAt.toISOString()
        };
    }
    constructor(db){
        this.db = db;
    }
};
CouponsService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], CouponsService);

//# sourceMappingURL=coupons.service.js.map