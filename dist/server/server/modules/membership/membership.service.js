"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MembershipService", {
    enumerable: true,
    get: function() {
        return MembershipService;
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
let MembershipService = class MembershipService {
    // ---- Customer side ----
    async getMembership(customerId) {
        const customerRows = await this.db.select({
            id: _schema.customers.id,
            email: _schema.customers.email,
            phone: _schema.customers.phone,
            fullName: _schema.customers.fullName,
            status: _schema.customers.status,
            totalSpentAed: _schema.customers.totalSpentAed,
            orderCount: _schema.customers.orderCount,
            countryCode: _schema.customers.countryCode,
            memberLevelId: _schema.customers.memberLevelId,
            createdAt: _schema.customers.createdAt
        }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.id, customerId)).limit(1);
        if (customerRows.length === 0) {
            throw new _common.NotFoundException('用户不存在');
        }
        const customer = {
            id: customerRows[0].id,
            email: customerRows[0].email,
            phone: customerRows[0].phone,
            fullName: customerRows[0].fullName,
            status: customerRows[0].status,
            totalSpentAed: String(customerRows[0].totalSpentAed),
            orderCount: customerRows[0].orderCount,
            countryCode: customerRows[0].countryCode,
            memberLevelId: customerRows[0].memberLevelId,
            createdAt: customerRows[0].createdAt.toISOString()
        };
        const total = Number(customer.totalSpentAed);
        const levels = await this.listLevels();
        const activeLevels = levels.filter((l)=>l.isActive);
        let level = null;
        let nextLevel = null;
        for (const l of activeLevels){
            if (total >= Number(l.minSpendAed)) {
                level = l;
            } else if (!nextLevel || Number(l.minSpendAed) < Number(nextLevel.minSpendAed)) {
                nextLevel = l;
            }
        }
        let progress = 0;
        if (level && nextLevel) {
            const curMin = Number(level.minSpendAed);
            const nextMin = Number(nextLevel.minSpendAed);
            if (nextMin > curMin) {
                progress = Math.min(100, Math.round((total - curMin) / (nextMin - curMin) * 100));
            }
        } else if (!level && nextLevel) {
            const nextMin = Number(nextLevel.minSpendAed);
            progress = nextMin > 0 ? Math.min(100, Math.round(total / nextMin * 100)) : 0;
        }
        const grants = await this.getMyCoupons(customerId);
        return {
            customer,
            level,
            nextLevel,
            nextLevelProgress: progress,
            coupons: grants
        };
    }
    async getMyCoupons(customerId) {
        const now = new Date();
        const rows = await this.db.select({
            id: _schema.couponGrants.id,
            couponId: _schema.couponGrants.couponId,
            code: _schema.coupons.code,
            nameEn: _schema.coupons.nameEn,
            nameZh: _schema.coupons.nameZh,
            nameAr: _schema.coupons.nameAr,
            type: _schema.coupons.type,
            value: _schema.coupons.value,
            minSpendAed: _schema.coupons.minSpendAed,
            maxDiscountAed: _schema.coupons.maxDiscountAed,
            validTo: _schema.coupons.validTo,
            status: _schema.couponGrants.status,
            usedAt: _schema.couponGrants.usedAt
        }).from(_schema.couponGrants).innerJoin(_schema.coupons, (0, _drizzleorm.eq)(_schema.couponGrants.couponId, _schema.coupons.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.couponGrants.customerId, customerId), (0, _drizzleorm.eq)(_schema.coupons.isActive, true))).orderBy((0, _drizzleorm.desc)(_schema.couponGrants.createdAt));
        return rows.filter((r)=>!r.validTo || new Date(r.validTo) >= now).map((r)=>({
                id: r.id,
                couponId: r.couponId,
                code: r.code,
                nameEn: r.nameEn,
                nameZh: r.nameZh,
                nameAr: r.nameAr,
                type: r.type,
                value: String(r.value),
                minSpendAed: String(r.minSpendAed),
                maxDiscountAed: r.maxDiscountAed !== null ? String(r.maxDiscountAed) : null,
                validTo: r.validTo ? r.validTo.toISOString() : null,
                status: r.status,
                usedAt: r.usedAt ? r.usedAt.toISOString() : null
            }));
    }
    // ---- Admin: member levels ----
    async listLevels() {
        const rows = await this.db.select({
            id: _schema.memberLevels.id,
            name: _schema.memberLevels.name,
            nameZh: _schema.memberLevels.nameZh,
            nameAr: _schema.memberLevels.nameAr,
            minSpendAed: _schema.memberLevels.minSpendAed,
            discountPercent: _schema.memberLevels.discountPercent,
            badgeColor: _schema.memberLevels.badgeColor,
            descriptionEn: _schema.memberLevels.descriptionEn,
            descriptionZh: _schema.memberLevels.descriptionZh,
            descriptionAr: _schema.memberLevels.descriptionAr,
            isActive: _schema.memberLevels.isActive,
            sortOrder: _schema.memberLevels.sortOrder
        }).from(_schema.memberLevels).orderBy(_schema.memberLevels.minSpendAed);
        return rows.map((r)=>({
                id: r.id,
                name: r.name,
                nameZh: r.nameZh,
                nameAr: r.nameAr,
                minSpendAed: String(r.minSpendAed),
                discountPercent: String(r.discountPercent),
                badgeColor: r.badgeColor,
                descriptionEn: r.descriptionEn,
                descriptionZh: r.descriptionZh,
                descriptionAr: r.descriptionAr,
                isActive: r.isActive,
                sortOrder: r.sortOrder
            }));
    }
    async updateLevel(id, input) {
        const patch = {};
        if (input.name !== undefined) patch.name = input.name;
        if (input.nameZh !== undefined) patch.nameZh = input.nameZh;
        if (input.nameAr !== undefined) patch.nameAr = input.nameAr;
        if (input.minSpendAed !== undefined) patch.minSpendAed = input.minSpendAed;
        if (input.discountPercent !== undefined) patch.discountPercent = input.discountPercent;
        if (input.badgeColor !== undefined) patch.badgeColor = input.badgeColor;
        if (input.descriptionEn !== undefined) patch.descriptionEn = input.descriptionEn;
        if (input.descriptionZh !== undefined) patch.descriptionZh = input.descriptionZh;
        if (input.descriptionAr !== undefined) patch.descriptionAr = input.descriptionAr;
        if (input.isActive !== undefined) patch.isActive = input.isActive;
        if (input.sortOrder !== undefined) patch.sortOrder = input.sortOrder;
        await this.db.update(_schema.memberLevels).set(patch).where((0, _drizzleorm.eq)(_schema.memberLevels.id, id));
        const updated = await this.listLevels();
        const found = updated.find((l)=>l.id === id);
        if (!found) throw new _common.NotFoundException('等级不存在');
        return found;
    }
    // ---- Admin: customers ----
    async listCustomers(params) {
        const page = params.page ?? 1;
        const pageSize = params.pageSize ?? 10;
        const offset = (page - 1) * pageSize;
        const conditions = [];
        if (params.search) {
            const searchLower = `%${params.search.toLowerCase()}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.customers.fullName, searchLower), (0, _drizzleorm.ilike)(_schema.customers.email, searchLower), (0, _drizzleorm.ilike)(_schema.customers.phone, searchLower)));
        }
        // 技师和会员彻底分开：已在技师通道里的账号不出现在会员列表
        conditions.push((0, _drizzleorm.sql)`NOT EXISTS (SELECT 1 FROM technicians t WHERE t.customer_id = ${_schema.customers.id})`);
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.customers).where(whereClause);
        const rows = await this.db.select({
            id: _schema.customers.id,
            email: _schema.customers.email,
            phone: _schema.customers.phone,
            fullName: _schema.customers.fullName,
            status: _schema.customers.status,
            totalSpentAed: _schema.customers.totalSpentAed,
            orderCount: _schema.customers.orderCount,
            countryCode: _schema.customers.countryCode,
            memberLevelId: _schema.customers.memberLevelId,
            createdAt: _schema.customers.createdAt
        }).from(_schema.customers).where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.customers.createdAt)).limit(pageSize).offset(offset);
        const levels = await this.listLevels();
        const items = rows.map((r)=>({
                id: r.id,
                email: r.email,
                phone: r.phone,
                fullName: r.fullName,
                status: r.status,
                totalSpentAed: String(r.totalSpentAed),
                orderCount: r.orderCount,
                countryCode: r.countryCode,
                memberLevelId: r.memberLevelId,
                createdAt: r.createdAt.toISOString()
            }));
        return {
            items,
            total: Number(total),
            page,
            pageSize
        };
    }
    /** 删除会员：有订单或有技师档案的不允许直接删，避免破坏账务 */ async deleteCustomer(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT
            (SELECT count(*)::int FROM customer_orders WHERE customer_id = ${customerId}) AS orders,
            (SELECT count(*)::int FROM technicians WHERE customer_id = ${customerId}) AS techs`);
        if (Number(rows[0]?.techs ?? 0) > 0) {
            throw new _common.ConflictException('该账号已有技师档案，请到技师管理里停用/删除技师，而不是删会员');
        }
        if (Number(rows[0]?.orders ?? 0) > 0) {
            throw new _common.ConflictException('该会员有历史订单，不能直接删除（可停用账号）');
        }
        await this.db.execute((0, _drizzleorm.sql)`DELETE FROM customers WHERE id = ${customerId}`);
    }
    async updateCustomer(customerId, dto) {
        const existing = await this.db.select({
            id: _schema.customers.id
        }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.id, customerId)).limit(1);
        if (existing.length === 0) {
            throw new _common.NotFoundException('会员不存在');
        }
        const patch = {};
        if (dto.fullName !== undefined) patch.fullName = dto.fullName;
        if (dto.phone !== undefined) {
            const phone = String(dto.phone).trim();
            const dup = await this.db.select({
                id: _schema.customers.id
            }).from(_schema.customers).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.customers.phone, phone), (0, _drizzleorm.ne)(_schema.customers.id, customerId))).limit(1);
            if (dup.length > 0) {
                throw new _common.ConflictException('该手机号已被其他客户使用');
            }
            patch.phone = phone || null;
        }
        if (dto.email !== undefined) {
            const email = String(dto.email).trim().toLowerCase();
            const dup = await this.db.select({
                id: _schema.customers.id
            }).from(_schema.customers).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.customers.email, email), (0, _drizzleorm.ne)(_schema.customers.id, customerId))).limit(1);
            if (dup.length > 0) {
                throw new _common.ConflictException('该邮箱已被其他客户使用');
            }
            patch.email = email;
        }
        if (Object.keys(patch).length > 0) {
            await this.db.update(_schema.customers).set(patch).where((0, _drizzleorm.eq)(_schema.customers.id, customerId));
        }
        return this.getCustomerDetail(customerId);
    }
    async getCustomerDetail(customerId) {
        const customerRows = await this.db.select({
            id: _schema.customers.id,
            email: _schema.customers.email,
            phone: _schema.customers.phone,
            fullName: _schema.customers.fullName,
            status: _schema.customers.status,
            totalSpentAed: _schema.customers.totalSpentAed,
            orderCount: _schema.customers.orderCount,
            countryCode: _schema.customers.countryCode,
            memberLevelId: _schema.customers.memberLevelId,
            createdAt: _schema.customers.createdAt
        }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.id, customerId)).limit(1);
        if (customerRows.length === 0) {
            throw new _common.NotFoundException('会员不存在');
        }
        const customer = {
            id: customerRows[0].id,
            email: customerRows[0].email,
            phone: customerRows[0].phone,
            fullName: customerRows[0].fullName,
            status: customerRows[0].status,
            totalSpentAed: String(customerRows[0].totalSpentAed),
            orderCount: customerRows[0].orderCount,
            countryCode: customerRows[0].countryCode,
            memberLevelId: customerRows[0].memberLevelId,
            createdAt: customerRows[0].createdAt.toISOString()
        };
        const orderRows = await this.db.select({
            id: _schema.customerOrders.id,
            orderNo: _schema.customerOrders.orderNo,
            customerId: _schema.customerOrders.customerId,
            customerName: _schema.customerOrders.customerName,
            customerEmail: _schema.customerOrders.customerEmail,
            customerPhone: _schema.customerOrders.customerPhone,
            shippingAddress: _schema.customerOrders.shippingAddress,
            city: _schema.customerOrders.city,
            emirate: _schema.customerOrders.emirate,
            totalAmountAed: _schema.customerOrders.totalAmountAed,
            status: _schema.customerOrders.status,
            paymentMethod: _schema.customerOrders.paymentMethod,
            paymentStatus: _schema.customerOrders.paymentStatus,
            transactionId: _schema.customerOrders.transactionId,
            createdAt: _schema.customerOrders.createdAt
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.customerId, customerId)).orderBy((0, _drizzleorm.desc)(_schema.customerOrders.createdAt));
        const orderIds = orderRows.map((r)=>r.id);
        let itemsByOrder = new Map();
        if (orderIds.length > 0) {
            const itemRows = await this.db.select({
                id: _schema.orderItems.id,
                orderId: _schema.orderItems.orderId,
                productId: _schema.orderItems.productId,
                productNameEn: _schema.orderItems.productNameEn,
                productNameZh: _schema.orderItems.productNameZh,
                productNameAr: _schema.orderItems.productNameAr,
                unitPriceAed: _schema.orderItems.unitPriceAed,
                quantity: _schema.orderItems.quantity,
                subtotalAed: _schema.orderItems.subtotalAed
            }).from(_schema.orderItems).where((0, _drizzleorm.inArray)(_schema.orderItems.orderId, orderIds));
            for (const row of itemRows){
                const existing = itemsByOrder.get(row.orderId) ?? [];
                existing.push({
                    id: row.id,
                    productId: row.productId,
                    productNameEn: row.productNameEn,
                    productNameZh: row.productNameZh,
                    productNameAr: row.productNameAr,
                    unitPriceAed: String(row.unitPriceAed),
                    quantity: row.quantity,
                    subtotalAed: String(row.subtotalAed)
                });
                itemsByOrder.set(row.orderId, existing);
            }
        }
        const orders = orderRows.map((r)=>({
                id: r.id,
                orderNo: r.orderNo,
                customerId: r.customerId,
                customerName: r.customerName,
                customerEmail: r.customerEmail,
                customerPhone: r.customerPhone,
                shippingAddress: r.shippingAddress,
                city: r.city,
                emirate: r.emirate,
                totalAmountAed: String(r.totalAmountAed),
                status: r.status,
                paymentMethod: r.paymentMethod,
                paymentStatus: r.paymentStatus,
                transactionId: r.transactionId,
                paymentReference: null,
                paymentNote: null,
                paidAt: null,
                couponCode: null,
                discountAmountAed: '0',
                countryCode: '971',
                createdAt: r.createdAt.toISOString(),
                items: itemsByOrder.get(r.id) ?? []
            }));
        return {
            ...customer,
            orders
        };
    }
    constructor(db){
        this.db = db;
    }
};
MembershipService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], MembershipService);

//# sourceMappingURL=membership.service.js.map