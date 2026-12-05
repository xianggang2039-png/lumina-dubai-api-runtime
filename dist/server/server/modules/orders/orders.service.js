"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OrdersService", {
    enumerable: true,
    get: function() {
        return OrdersService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _nodecrypto = require("node:crypto");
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
function generateOrderNo() {
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `ORD-${Date.now()}${rand}`;
}
function mapOrderRow(row) {
    return {
        id: row.id,
        orderNo: row.orderNo,
        customerId: row.customerId ?? null,
        customerName: row.customerName,
        customerEmail: row.customerEmail,
        customerPhone: row.customerPhone,
        shippingAddress: row.shippingAddress,
        city: row.city,
        emirate: row.emirate,
        totalAmountAed: String(row.totalAmountAed),
        status: row.status,
        paymentMethod: row.paymentMethod,
        paymentStatus: row.paymentStatus,
        transactionId: row.transactionId,
        paymentReference: row.paymentReference ?? null,
        paymentNote: row.paymentNote ?? null,
        paidAt: row.paidAt ? row.paidAt.toISOString() : null,
        couponCode: row.couponCode ?? null,
        discountAmountAed: String(row.discountAmountAed ?? 0),
        countryCode: row.countryCode ?? '971',
        createdAt: row.createdAt.toISOString(),
        items: []
    };
}
function mapOrderItemRow(row) {
    return {
        id: row.id,
        productId: row.productId ?? null,
        productNameEn: row.productNameEn,
        productNameZh: row.productNameZh,
        productNameAr: row.productNameAr,
        unitPriceAed: String(row.unitPriceAed),
        quantity: row.quantity,
        subtotalAed: String(row.subtotalAed)
    };
}
let OrdersService = class OrdersService {
    async create(dto) {
        if (!dto.items || dto.items.length === 0) {
            throw new _common.BadRequestException('订单项不能为空');
        }
        const productIds = dto.items.map((item)=>item.productId);
        const productList = await this.db.select({
            id: _schema.products.id,
            nameEn: _schema.products.nameEn,
            nameZh: _schema.products.nameZh,
            nameAr: _schema.products.nameAr,
            salePriceAed: _schema.products.salePriceAed,
            discountPercent: _schema.products.discountPercent,
            stock: _schema.products.stock
        }).from(_schema.products).where((0, _drizzleorm.inArray)(_schema.products.id, productIds));
        const productMap = new Map();
        for (const p of productList){
            productMap.set(p.id, p);
        }
        let subtotal = 0;
        const orderItemsData = [];
        for (const item of dto.items){
            const product = productMap.get(item.productId);
            if (!product) {
                throw new _common.BadRequestException(`产品不存在: ${item.productId}`);
            }
            if (product.stock < item.quantity) {
                throw new _common.ConflictException(`产品库存不足: ${product.nameEn}`);
            }
            const listPrice = Number(product.salePriceAed);
            const discountPct = Number(product.discountPercent ?? 0);
            const unitPrice = discountPct > 0 ? Math.round(listPrice * (100 - discountPct) / 100 * 100) / 100 : listPrice;
            const lineTotal = Math.round(unitPrice * item.quantity * 100) / 100;
            subtotal += lineTotal;
            orderItemsData.push({
                productId: product.id,
                productNameEn: product.nameEn,
                productNameZh: product.nameZh,
                productNameAr: product.nameAr,
                unitPriceAed: String(unitPrice),
                quantity: item.quantity,
                subtotalAed: String(lineTotal)
            });
        }
        // Coupon validation & discount
        let couponId = null;
        let couponCode = dto.couponCode?.trim() ? dto.couponCode.trim().toUpperCase() : null;
        let discountAmount = 0;
        if (couponCode) {
            const found = await this.db.select({
                id: _schema.coupons.id,
                code: _schema.coupons.code,
                type: _schema.coupons.type,
                value: _schema.coupons.value,
                minSpendAed: _schema.coupons.minSpendAed,
                maxDiscountAed: _schema.coupons.maxDiscountAed,
                totalUsageLimit: _schema.coupons.totalUsageLimit,
                perCustomerLimit: _schema.coupons.perCustomerLimit,
                validFrom: _schema.coupons.validFrom,
                validTo: _schema.coupons.validTo,
                isActive: _schema.coupons.isActive,
                usedCount: _schema.coupons.usedCount
            }).from(_schema.coupons).where((0, _drizzleorm.eq)(_schema.coupons.code, couponCode)).limit(1);
            const c = found[0];
            if (!c || !c.isActive) {
                throw new _common.BadRequestException('优惠券无效或已停用');
            }
            const now = new Date();
            if (c.validFrom && new Date(c.validFrom) > now) {
                throw new _common.BadRequestException('优惠券尚未生效');
            }
            if (c.validTo && new Date(c.validTo) < now) {
                throw new _common.BadRequestException('优惠券已过期');
            }
            if (c.totalUsageLimit != null && c.usedCount >= c.totalUsageLimit) {
                throw new _common.BadRequestException('优惠券使用次数已达上限');
            }
            if (Number(c.minSpendAed) > subtotal) {
                throw new _common.BadRequestException(`满 ${c.minSpendAed} AED 可用`);
            }
            // 归属校验：仅“定向发放”的券（该券已存在发放记录）才限定账号；
            // 未发放过任何人的券视为公开优惠码，所有客户可用
            if (dto.customerId) {
                const grantRows = await this.db.select({
                    id: _schema.couponGrants.id,
                    status: _schema.couponGrants.status,
                    orderId: _schema.couponGrants.orderId
                }).from(_schema.couponGrants).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.couponGrants.couponId, c.id), (0, _drizzleorm.eq)(_schema.couponGrants.customerId, dto.customerId)));
                const anyGrantEver = await this.db.select({
                    id: _schema.couponGrants.id
                }).from(_schema.couponGrants).where((0, _drizzleorm.eq)(_schema.couponGrants.couponId, c.id)).limit(1);
                if (anyGrantEver.length > 0) {
                    if (grantRows.length === 0) {
                        throw new _common.BadRequestException('该优惠券不属于你的账号，无法使用');
                    }
                    const mine = grantRows[0];
                    if (mine.status !== 'granted') {
                        throw new _common.BadRequestException('该优惠券你已使用或已失效');
                    }
                }
                // 每人限用次数（公开发放与定向发放都生效）
                const perLimit = Number(c.perCustomerLimit ?? 1);
                if (perLimit > 0) {
                    const usedByMe = await this.db.select({
                        id: _schema.couponGrants.id
                    }).from(_schema.couponGrants).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.couponGrants.couponId, c.id), (0, _drizzleorm.eq)(_schema.couponGrants.customerId, dto.customerId), (0, _drizzleorm.eq)(_schema.couponGrants.status, 'used')));
                    const usedOrders = await this.db.select({
                        id: _schema.customerOrders.id
                    }).from(_schema.customerOrders).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.customerOrders.couponId, c.id), (0, _drizzleorm.eq)(_schema.customerOrders.customerId, dto.customerId))).catch(()=>[]);
                    const effectiveUsed = Math.max(usedByMe.length, usedOrders.length);
                    if (effectiveUsed >= perLimit) {
                        throw new _common.BadRequestException(`该优惠券每人限用 ${perLimit} 次，你已达到上限`);
                    }
                }
            }
            if (c.type === 'fixed') {
                discountAmount = Math.min(Number(c.value), subtotal);
            } else {
                discountAmount = Math.round(subtotal * Number(c.value) / 100 * 100) / 100;
                if (c.maxDiscountAed != null && Number(c.maxDiscountAed) > 0) {
                    discountAmount = Math.min(discountAmount, Number(c.maxDiscountAed));
                }
            }
            couponId = c.id;
        }
        const totalAmount = Math.round((subtotal - discountAmount) * 100) / 100;
        const orderNo = generateOrderNo();
        const transactionId = `TXN-${Date.now()}`;
        const result = await this.db.transaction(async (tx)=>{
            const insertedOrders = await tx.insert(_schema.customerOrders).values({
                orderNo,
                customerId: dto.customerId ?? null,
                customerName: dto.customerName,
                customerEmail: dto.customerEmail,
                customerPhone: dto.customerPhone,
                shippingAddress: dto.shippingAddress,
                city: dto.city,
                emirate: dto.emirate,
                totalAmountAed: String(totalAmount),
                status: 'pending',
                paymentMethod: dto.paymentMethod,
                paymentStatus: 'pending',
                transactionId,
                paymentReference: dto.paymentReference ?? null,
                paymentNote: dto.paymentNote ?? null,
                couponId,
                couponCode,
                discountAmountAed: String(discountAmount),
                countryCode: dto.countryCode ?? '971'
            }).returning({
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
                paymentReference: _schema.customerOrders.paymentReference,
                paymentNote: _schema.customerOrders.paymentNote,
                couponCode: _schema.customerOrders.couponCode,
                discountAmountAed: _schema.customerOrders.discountAmountAed,
                countryCode: _schema.customerOrders.countryCode,
                createdAt: _schema.customerOrders.createdAt
            });
            const orderRow = insertedOrders[0];
            const itemsToInsert = orderItemsData.map((item)=>({
                    orderId: orderRow.id,
                    productId: item.productId,
                    productNameEn: item.productNameEn,
                    productNameZh: item.productNameZh,
                    productNameAr: item.productNameAr,
                    unitPriceAed: item.unitPriceAed,
                    quantity: item.quantity,
                    subtotalAed: item.subtotalAed
                }));
            const insertedItems = await tx.insert(_schema.orderItems).values(itemsToInsert).returning({
                id: _schema.orderItems.id,
                productId: _schema.orderItems.productId,
                productNameEn: _schema.orderItems.productNameEn,
                productNameZh: _schema.orderItems.productNameZh,
                productNameAr: _schema.orderItems.productNameAr,
                unitPriceAed: _schema.orderItems.unitPriceAed,
                quantity: _schema.orderItems.quantity,
                subtotalAed: _schema.orderItems.subtotalAed
            });
            for (const item of orderItemsData){
                await tx.update(_schema.products).set({
                    stock: (0, _drizzleorm.sql)`${_schema.products.stock} - ${item.quantity}`
                }).where((0, _drizzleorm.eq)(_schema.products.id, item.productId));
            }
            // mark coupon used
            if (couponId) {
                await tx.update(_schema.coupons).set({
                    usedCount: (0, _drizzleorm.sql)`${_schema.coupons.usedCount} + 1`
                }).where((0, _drizzleorm.eq)(_schema.coupons.id, couponId));
                if (dto.customerId) {
                    await tx.update(_schema.couponGrants).set({
                        status: 'used',
                        usedAt: new Date(),
                        orderId: orderRow.id
                    }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.couponGrants.couponId, couponId), (0, _drizzleorm.eq)(_schema.couponGrants.customerId, dto.customerId), (0, _drizzleorm.eq)(_schema.couponGrants.status, 'granted')));
                }
            }
            return {
                orderRow,
                insertedItems
            };
        });
        const order = mapOrderRow(result.orderRow);
        order.items = result.insertedItems.map(mapOrderItemRow);
        return order;
    }
    /** 优惠券实时校验：供结账页"使用优惠券"按钮计算抵扣额 */ async validateCoupon(code, subtotal, customerId) {
        const couponCode = (code || '').trim().toUpperCase();
        if (!couponCode) {
            return {
                valid: false,
                discountAmount: 0,
                message: '请输入优惠券码'
            };
        }
        const found = await this.db.select({
            id: _schema.coupons.id,
            code: _schema.coupons.code,
            type: _schema.coupons.type,
            value: _schema.coupons.value,
            minSpendAed: _schema.coupons.minSpendAed,
            maxDiscountAed: _schema.coupons.maxDiscountAed,
            totalUsageLimit: _schema.coupons.totalUsageLimit,
            perCustomerLimit: _schema.coupons.perCustomerLimit,
            validFrom: _schema.coupons.validFrom,
            validTo: _schema.coupons.validTo,
            isActive: _schema.coupons.isActive,
            usedCount: _schema.coupons.usedCount
        }).from(_schema.coupons).where((0, _drizzleorm.eq)(_schema.coupons.code, couponCode)).limit(1);
        const c = found[0];
        if (!c || !c.isActive) {
            return {
                valid: false,
                discountAmount: 0,
                message: '优惠券无效或已停用'
            };
        }
        const now = new Date();
        if (c.validFrom && new Date(c.validFrom) > now) {
            return {
                valid: false,
                discountAmount: 0,
                message: '优惠券尚未生效'
            };
        }
        if (c.validTo && new Date(c.validTo) < now) {
            return {
                valid: false,
                discountAmount: 0,
                message: '优惠券已过期'
            };
        }
        if (c.totalUsageLimit != null && c.usedCount >= c.totalUsageLimit) {
            return {
                valid: false,
                discountAmount: 0,
                message: '优惠券使用次数已达上限'
            };
        }
        // 归属校验：仅“定向发放”的券（该券已存在发放记录）才限定账号；
        // 未发放过任何人的券视为公开优惠码，所有客户可用
        if (customerId) {
            const allGrants = await this.db.select({
                id: _schema.couponGrants.id
            }).from(_schema.couponGrants).where((0, _drizzleorm.eq)(_schema.couponGrants.couponId, c.id)).limit(1);
            if (allGrants.length > 0) {
                const grant = await this.db.select({
                    id: _schema.couponGrants.id,
                    status: _schema.couponGrants.status
                }).from(_schema.couponGrants).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.couponGrants.couponId, c.id), (0, _drizzleorm.eq)(_schema.couponGrants.customerId, customerId))).limit(1);
                if (grant.length === 0) {
                    return {
                        valid: false,
                        discountAmount: 0,
                        message: '该优惠券不属于你的账号，无法使用'
                    };
                }
                if (grant[0].status !== 'granted') {
                    return {
                        valid: false,
                        discountAmount: 0,
                        message: '该优惠券你已使用或已失效'
                    };
                }
            }
            // 每人限用次数：以该券已用订单数为准
            const perLimit = Number(c.perCustomerLimit ?? 1);
            if (perLimit > 0) {
                const usedRow = await this.db.select({
                    id: _schema.customerOrders.id
                }).from(_schema.customerOrders).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.customerOrders.couponId, c.id), (0, _drizzleorm.eq)(_schema.customerOrders.customerId, customerId))).catch(()=>[]);
                if (usedRow.length >= perLimit) {
                    return {
                        valid: false,
                        discountAmount: 0,
                        message: `该优惠券每人限用 ${perLimit} 次，你已达到上限`
                    };
                }
            }
        }
        if (Number(c.minSpendAed) > subtotal) {
            return {
                valid: false,
                discountAmount: 0,
                message: `满 ${c.minSpendAed} AED 可用`
            };
        }
        let discountAmount = 0;
        if (c.type === 'fixed') {
            discountAmount = Math.min(Number(c.value), subtotal);
        } else {
            discountAmount = Math.round(subtotal * Number(c.value) / 100 * 100) / 100;
            if (c.maxDiscountAed != null && Number(c.maxDiscountAed) > 0) {
                discountAmount = Math.min(discountAmount, Number(c.maxDiscountAed));
            }
        }
        discountAmount = Math.round(discountAmount * 100) / 100;
        return {
            valid: true,
            discountAmount
        };
    }
    async findOne(id) {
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
            paymentReference: _schema.customerOrders.paymentReference,
            paymentNote: _schema.customerOrders.paymentNote,
            paidAt: _schema.customerOrders.paidAt,
            couponCode: _schema.customerOrders.couponCode,
            discountAmountAed: _schema.customerOrders.discountAmountAed,
            countryCode: _schema.customerOrders.countryCode,
            createdAt: _schema.customerOrders.createdAt
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
        if (orderRows.length === 0) {
            throw new _common.NotFoundException('订单不存在');
        }
        const itemRows = await this.db.select({
            id: _schema.orderItems.id,
            productId: _schema.orderItems.productId,
            productNameEn: _schema.orderItems.productNameEn,
            productNameZh: _schema.orderItems.productNameZh,
            productNameAr: _schema.orderItems.productNameAr,
            unitPriceAed: _schema.orderItems.unitPriceAed,
            quantity: _schema.orderItems.quantity,
            subtotalAed: _schema.orderItems.subtotalAed
        }).from(_schema.orderItems).where((0, _drizzleorm.eq)(_schema.orderItems.orderId, id));
        const order = mapOrderRow(orderRows[0]);
        order.items = itemRows.map(mapOrderItemRow);
        order.logistics = await this.getLogistics(id);
        return order;
    }
    // ---- Customer: my orders ----
    async findMyOrders(customerId) {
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
            paymentReference: _schema.customerOrders.paymentReference,
            paymentNote: _schema.customerOrders.paymentNote,
            paidAt: _schema.customerOrders.paidAt,
            couponCode: _schema.customerOrders.couponCode,
            discountAmountAed: _schema.customerOrders.discountAmountAed,
            countryCode: _schema.customerOrders.countryCode,
            createdAt: _schema.customerOrders.createdAt
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.customerId, customerId)).orderBy((0, _drizzleorm.desc)(_schema.customerOrders.createdAt));
        const orderIds = orderRows.map((row)=>row.id);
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
                const item = mapOrderItemRow(row);
                const existing = itemsByOrder.get(row.orderId) ?? [];
                existing.push(item);
                itemsByOrder.set(row.orderId, existing);
            }
        }
        const items = [];
        for (const row of orderRows){
            const order = mapOrderRow(row);
            order.items = itemsByOrder.get(row.id) ?? [];
            order.logistics = await this.getLogistics(row.id);
            items.push(order);
        }
        return items;
    }
    async findMyOrder(customerId, id) {
        const order = await this.findOne(id);
        if (order.customerId !== customerId) {
            throw new _common.NotFoundException('订单不存在');
        }
        return order;
    }
    // ---- Payment ----
    async submitTransfer(id, reference, note, proofUrl) {
        const orderRows = await this.db.select({
            id: _schema.customerOrders.id
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
        if (orderRows.length === 0) {
            throw new _common.NotFoundException('订单不存在');
        }
        await this.db.update(_schema.customerOrders).set({
            paymentReference: reference || null,
            paymentNote: note || null,
            ...proofUrl ? {
                paymentProofUrl: proofUrl
            } : {}
        }).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
        return this.findOne(id);
    }
    // ---- Admin: confirm payment (mark paid) ----
    async markPaid(id) {
        const orderRows = await this.db.select({
            id: _schema.customerOrders.id,
            customerId: _schema.customerOrders.customerId,
            totalAmountAed: _schema.customerOrders.totalAmountAed,
            paymentStatus: _schema.customerOrders.paymentStatus
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
        if (orderRows.length === 0) {
            throw new _common.NotFoundException('订单不存在');
        }
        const row = orderRows[0];
        if (row.paymentStatus === 'paid') {
            return this.findOne(id);
        }
        await this.db.transaction(async (tx)=>{
            await tx.update(_schema.customerOrders).set({
                paymentStatus: 'paid',
                status: 'processing',
                paidAt: new Date()
            }).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
            if (row.customerId) {
                const customerRows = await tx.select({
                    id: _schema.customers.id,
                    totalSpentAed: _schema.customers.totalSpentAed,
                    orderCount: _schema.customers.orderCount
                }).from(_schema.customers).where((0, _drizzleorm.eq)(_schema.customers.id, row.customerId));
                const customer = customerRows[0];
                if (customer) {
                    const newTotal = Math.round((Number(customer.totalSpentAed) + Number(row.totalAmountAed)) * 100) / 100;
                    const newCount = customer.orderCount + 1;
                    const levels = await tx.select({
                        id: _schema.memberLevels.id,
                        minSpendAed: _schema.memberLevels.minSpendAed
                    }).from(_schema.memberLevels).where((0, _drizzleorm.eq)(_schema.memberLevels.isActive, true));
                    let levelId = null;
                    for (const level of levels){
                        if (newTotal >= Number(level.minSpendAed)) {
                            levelId = level.id;
                        }
                    }
                    await tx.update(_schema.customers).set({
                        totalSpentAed: String(newTotal),
                        orderCount: newCount,
                        memberLevelId: levelId
                    }).where((0, _drizzleorm.eq)(_schema.customers.id, row.customerId));
                }
            }
        });
        return this.findOne(id);
    }
    // ---- Logistics ----
    async getLogistics(orderId) {
        const rows = await this.db.select({
            id: _schema.logistics.id,
            orderId: _schema.logistics.orderId,
            carrier: _schema.logistics.carrier,
            trackingNo: _schema.logistics.trackingNo,
            status: _schema.logistics.status,
            note: _schema.logistics.note,
            events: _schema.logistics.events
        }).from(_schema.logistics).where((0, _drizzleorm.eq)(_schema.logistics.orderId, orderId)).limit(1);
        if (rows.length === 0) return null;
        const row = rows[0];
        const events = Array.isArray(row.events) ? row.events.map((e)=>({
                status: e.status ?? '',
                note: e.note ?? '',
                at: e.at ?? ''
            })) : [];
        return {
            id: row.id,
            orderId: row.orderId,
            carrier: row.carrier ?? null,
            trackingNo: row.trackingNo ?? null,
            status: row.status,
            note: row.note ?? null,
            events
        };
    }
    async saveLogistics(orderId, input) {
        const existing = await this.db.select({
            id: _schema.logistics.id
        }).from(_schema.logistics).where((0, _drizzleorm.eq)(_schema.logistics.orderId, orderId)).limit(1);
        const event = {
            status: input.status ?? 'updated',
            note: input.note ?? '',
            at: new Date().toISOString()
        };
        if (existing.length === 0) {
            await this.db.insert(_schema.logistics).values({
                orderId,
                carrier: input.carrier ?? null,
                trackingNo: input.trackingNo ?? null,
                status: input.status ?? 'processing',
                note: input.note ?? null,
                events: [
                    event
                ]
            });
        } else {
            const current = await this.getLogistics(orderId);
            const events = [
                ...current?.events ?? [],
                event
            ];
            await this.db.update(_schema.logistics).set({
                carrier: input.carrier !== undefined ? input.carrier : current?.carrier ?? null,
                trackingNo: input.trackingNo !== undefined ? input.trackingNo : current?.trackingNo ?? null,
                status: input.status ?? current?.status ?? 'processing',
                note: input.note !== undefined ? input.note : current?.note ?? null,
                events: events
            }).where((0, _drizzleorm.eq)(_schema.logistics.orderId, orderId));
        }
        const updated = await this.getLogistics(orderId);
        if (!updated) {
            throw new _common.NotFoundException('物流记录不存在');
        }
        return updated;
    }
    /**
   * 在线支付确认（Ziina）：必须带支付单号，由服务端向支付网关核对。
   * 前端不能直接“说我付了”——以前那个无校验接口等于白送订单。
   */ async submitPayment(id, intentId) {
        const orderRows = await this.db.select({
            id: _schema.customerOrders.id,
            paymentStatus: _schema.customerOrders.paymentStatus,
            totalAmountAed: _schema.customerOrders.totalAmountAed
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
        if (orderRows.length === 0) {
            throw new _common.NotFoundException('订单不存在');
        }
        const orderRow = orderRows[0];
        if (orderRow.paymentStatus === 'paid') {
            return {
                success: true,
                transactionId: '',
                paymentStatus: 'paid',
                message: '订单已支付'
            };
        }
        const intent = String(intentId || '').trim();
        if (!intent) {
            throw new _common.BadRequestException('缺少支付单号，请使用在线支付或银行转账');
        }
        const payBase = (process.env.PAY_BASE_URL || 'https://pay.sonikaco.com').replace(/\/$/, '');
        let status = null;
        try {
            const res = await fetch(`${payBase}/status?id=${encodeURIComponent(intent)}`, {
                headers: {
                    Accept: 'application/json'
                }
            });
            status = await res.json().catch(()=>null);
        } catch  {
            throw new _common.ServiceUnavailableException('支付网关暂时不可用，请稍后重试或改用银行转账');
        }
        if (!status || !status.paid) {
            return {
                success: false,
                transactionId: '',
                paymentStatus: 'pending',
                message: '支付尚未确认，如已扣款请稍候刷新页面'
            };
        }
        // 金额必须覆盖订单应付金额（Ziina 返回的是 fils，1 AED = 100）
        const paidFils = Number(status.amount || 0);
        const expectedFils = Math.round(Number(orderRow.totalAmountAed || 0) * 100);
        if (paidFils > 0 && paidFils + 1 < expectedFils) {
            throw new _common.BadRequestException('支付金额与订单金额不一致，请联系客服核对');
        }
        const txId = `ziina:${intent}`;
        // 同一笔支付不能给两个订单用
        const used = await this.db.select({
            id: _schema.customerOrders.id
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.transactionId, txId));
        if (used.some((row)=>row.id !== id)) {
            throw new _common.BadRequestException('该笔支付已被其他订单使用');
        }
        await this.db.update(_schema.customerOrders).set({
            paymentStatus: 'paid',
            status: 'processing',
            transactionId: txId,
            paidAt: new Date()
        }).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
        return {
            success: true,
            transactionId: txId,
            paymentStatus: 'paid',
            message: '支付成功'
        };
    }
    // ---- 支付单号补确认 / 退款 ----
    /** 前端拿到支付单号后回写，客户换设备/关页也能找回这笔支付 */ async rememberIntent(id, intentId) {
        const intent = String(intentId || '').trim();
        if (!intent) throw new _common.BadRequestException('缺少支付单号');
        const rows = await this.db.select({
            id: _schema.customerOrders.id
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
        if (!rows.length) throw new _common.NotFoundException('订单不存在');
        await this.db.update(_schema.customerOrders).set({
            paymentIntentId: intent
        }).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id));
        return {
            ok: true
        };
    }
    /** 支付状态快照（客户/后台都用它，避免暴露整单） */ async paymentState(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT payment_status, payment_reference, payment_note, payment_proof_url,
             COALESCE(payment_intent_id, '') AS payment_intent_id,
             COALESCE(refunded_aed, 0)::float AS refunded_aed,
             COALESCE(refund_status, '') AS refund_status,
             total_amount_aed::float AS total_aed
      FROM customer_orders WHERE id = ${id} LIMIT 1
    `);
        if (!rows.length) throw new _common.NotFoundException('订单不存在');
        const r = rows[0];
        return {
            paymentStatus: r.payment_status,
            paymentReference: r.payment_reference,
            paymentNote: r.payment_note,
            paymentProofUrl: r.payment_proof_url,
            paymentIntentId: r.payment_intent_id,
            refundedAed: Number(r.refunded_aed || 0),
            refundStatus: r.refund_status,
            totalAed: Number(r.total_aed || 0)
        };
    }
    /** 后台按支付单号补确认：先存单号，再走与前台相同的服务端复核 */ async adminConfirmIntent(id, intentId) {
        const intent = String(intentId || '').trim();
        if (intent) await this.rememberIntent(id, intent);
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT COALESCE(payment_intent_id, '') AS pid FROM customer_orders WHERE id = ${id} LIMIT 1`);
        const stored = rows[0]?.pid || '';
        if (!intent && !stored) {
            throw new _common.BadRequestException('请填写 Ziina 支付单号（intent id）');
        }
        return this.submitPayment(id, intent || stored);
    }
    async adminListRefunds(orderId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, order_id, amount_aed::float AS amount_aed, method, reference, reason,
             status, ziina_refund_id, created_by, approved_by, approved_at, reject_reason, _created_at
      FROM order_refunds WHERE order_id = ${orderId}
      ORDER BY _created_at DESC
    `);
        const state = await this.paymentState(orderId);
        return {
            refunds: rows,
            refundedAed: state.refundedAed,
            refundStatus: state.refundStatus
        };
    }
    /** 校验订单可退余额，退款申请和执行共用 */ async refundableOrder(orderId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, payment_status, total_amount_aed::float AS total_aed,
             COALESCE(transaction_id, '') AS transaction_id,
             COALESCE(payment_intent_id, '') AS payment_intent_id
      FROM customer_orders WHERE id = ${orderId} LIMIT 1
    `);
        if (!rows.length) throw new _common.NotFoundException('订单不存在');
        const o = rows[0];
        if (o.payment_status !== 'paid' && o.payment_status !== 'refunded') {
            throw new _common.BadRequestException('订单尚未确认收款，不能退款');
        }
        const refundedRows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT COALESCE(sum(amount_aed), 0)::float AS refunded
      FROM order_refunds
      WHERE order_id = ${orderId} AND status IN ('completed', 'processing')
    `);
        const total = Math.round(Number(o.total_aed || 0) * 100) / 100;
        const already = Math.round(Number(refundedRows[0]?.refunded || 0) * 100) / 100;
        const remaining = Math.round((total - already) * 100) / 100;
        return {
            total,
            already,
            remaining,
            transactionId: String(o.transaction_id || ''),
            paymentIntentId: String(o.payment_intent_id || '')
        };
    }
    /** 提交退款申请：只落库，不动钱，等后台审批 */ async adminRequestRefund(orderId, dto) {
        const { total, already, remaining } = await this.refundableOrder(orderId);
        if (remaining <= 0) throw new _common.BadRequestException('该订单已全额退款');
        const amount = dto.amountAed === undefined || dto.amountAed === null ? remaining : Math.round(Number(dto.amountAed) * 100) / 100;
        if (!Number.isFinite(amount) || amount <= 0) throw new _common.BadRequestException('退款金额必须大于 0');
        if (amount > remaining + 0.01) {
            throw new _common.BadRequestException(`退款金额不能超过未退余额 AED ${remaining.toFixed(2)}`);
        }
        const method = [
            'ziina',
            'cash',
            'bank',
            'manual'
        ].includes(String(dto.method)) ? String(dto.method) : 'ziina';
        const reason = String(dto.reason || '').slice(0, 500) || null;
        const reference = String(dto.reference || '').trim().slice(0, 255) || null;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO order_refunds (order_id, amount_aed, method, reference, reason, status, created_by)
      VALUES (${orderId}, ${amount}, ${method}, ${reference}, ${reason}, 'pending_approval', ${dto.adminName || 'admin'})
      RETURNING id
    `);
        return {
            ok: true,
            refundId: rows[0]?.id,
            status: 'pending_approval',
            amountAed: amount,
            remainingAed: Math.round((total - already - amount) * 100) / 100,
            message: '退款申请已提交，等待有审批权限的管理员同意后才会真正退款'
        };
    }
    async adminRejectRefund(refundId, reason, adminName) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, status FROM order_refunds WHERE id = ${refundId} LIMIT 1
    `);
        if (!rows.length) throw new _common.NotFoundException('退款申请不存在');
        if (rows[0].status !== 'pending_approval') {
            throw new _common.BadRequestException('该退款申请已处理，不能重复驳回');
        }
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE order_refunds
      SET status = 'rejected', reject_reason = ${String(reason || '').slice(0, 500) || null},
          approved_by = ${adminName || 'admin'}, approved_at = CURRENT_TIMESTAMP
      WHERE id = ${refundId}
    `);
        return {
            ok: true,
            status: 'rejected'
        };
    }
    /** 审批通过：此刻才真正调用 Ziina / 记人工退款，并回写订单 */ async adminApproveRefund(refundId, adminName) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, order_id, amount_aed::float AS amount_aed, method, reference, reason, status
      FROM order_refunds WHERE id = ${refundId} LIMIT 1
    `);
        if (!rows.length) throw new _common.NotFoundException('退款申请不存在');
        const reqRow = rows[0];
        if (reqRow.status !== 'pending_approval') {
            throw new _common.BadRequestException('该退款申请已处理，不能重复审批');
        }
        const orderId = reqRow.order_id;
        const amount = Math.round(Number(reqRow.amount_aed) * 100) / 100;
        const method = String(reqRow.method);
        const { total, already, remaining, transactionId, paymentIntentId } = await this.refundableOrder(orderId);
        if (amount > remaining + 0.01) {
            throw new _common.BadRequestException(`未退余额只剩 AED ${remaining.toFixed(2)}，请驳回后重新申请`);
        }
        let reference = reqRow.reference || null;
        let ziinaRefundId = null;
        let execStatus = 'completed';
        if (method === 'ziina') {
            const intent = transactionId.startsWith('ziina:') ? transactionId.slice('ziina:'.length) : paymentIntentId;
            if (!intent) {
                throw new _common.BadRequestException('这笔订单没有可退的在线支付单号，请驳回后改用人工退款');
            }
            const payBase = (process.env.PAY_BASE_URL || 'https://pay.sonikaco.com').replace(/\/$/, '');
            const refundId = (0, _nodecrypto.randomUUID)();
            let data = null;
            try {
                const res = await fetch(`${payBase}/refund`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    body: JSON.stringify({
                        intentId: intent,
                        amountAed: amount,
                        refundId
                    })
                });
                data = await res.json().catch(()=>null);
                if (!res.ok) {
                    // Worker 还没部署 /refund 时，若后端自己配了 Ziina key 就直接调官方接口
                    const key = process.env.ZIINA_API_KEY;
                    if (!key) {
                        throw new _common.BadRequestException(`Ziina 退款未接通：${data?.error || res.status}。请在 Ziina 后台退款，或选择「人工/线下」把退款登记进来`);
                    }
                    const direct = await fetch('https://api-v2.ziina.com/api/refund', {
                        method: 'POST',
                        headers: {
                            Authorization: `Bearer ${key}`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            id: refundId,
                            payment_intent_id: intent,
                            amount: Math.round(amount * 100),
                            currency_code: 'AED'
                        })
                    });
                    data = await direct.json().catch(()=>null);
                    if (!direct.ok) {
                        throw new _common.BadRequestException(`Ziina 退款失败：${data?.message || data?.error || direct.status}（可到 Ziina 后台退款后人工登记）`);
                    }
                }
            } catch (e) {
                if (e instanceof _common.BadRequestException) throw e;
                throw new _common.ServiceUnavailableException('支付网关暂时不可用，请稍后重试或改用人工退款登记');
            }
            ziinaRefundId = data?.id || refundId;
            execStatus = data?.status === 'failed' ? 'failed' : data?.status === 'completed' ? 'completed' : 'processing';
            reference = reference || `ziina:${ziinaRefundId}`;
        }
        const newRefunded = Math.round((already + amount) * 100) / 100;
        const isFull = newRefunded >= total - 0.01;
        await this.db.transaction(async (tx)=>{
            await tx.execute((0, _drizzleorm.sql)`
        UPDATE order_refunds
        SET status = ${execStatus}, ziina_refund_id = ${ziinaRefundId}, reference = ${reference},
            approved_by = ${adminName || 'admin'}, approved_at = CURRENT_TIMESTAMP
        WHERE id = ${refundId}
      `);
            if (execStatus !== 'failed') {
                await tx.execute((0, _drizzleorm.sql)`
          UPDATE customer_orders
          SET refunded_aed = ${newRefunded},
              refund_status = ${isFull ? 'full' : 'partial'},
              status = CASE WHEN ${isFull} THEN 'refunded' ELSE status END
          WHERE id = ${orderId}
        `);
            }
        });
        return {
            ok: true,
            amountAed: amount,
            refundedAed: newRefunded,
            remainingAed: Math.round((total - newRefunded) * 100) / 100,
            status: execStatus,
            method,
            ziinaRefundId
        };
    }
    async findAdminList(params) {
        const page = params.page ?? 1;
        const pageSize = params.pageSize ?? 10;
        const offset = (page - 1) * pageSize;
        const conditions = [];
        if (params.status) {
            conditions.push((0, _drizzleorm.eq)(_schema.customerOrders.status, params.status));
        }
        if (params.search) {
            const searchLower = `%${params.search.toLowerCase()}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.customerOrders.orderNo, searchLower), (0, _drizzleorm.ilike)(_schema.customerOrders.customerName, searchLower), (0, _drizzleorm.ilike)(_schema.customerOrders.customerEmail, searchLower), (0, _drizzleorm.ilike)(_schema.customerOrders.customerPhone, searchLower)));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.customerOrders).where(whereClause);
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
            paymentReference: _schema.customerOrders.paymentReference,
            paymentNote: _schema.customerOrders.paymentNote,
            paidAt: _schema.customerOrders.paidAt,
            couponCode: _schema.customerOrders.couponCode,
            discountAmountAed: _schema.customerOrders.discountAmountAed,
            countryCode: _schema.customerOrders.countryCode,
            createdAt: _schema.customerOrders.createdAt
        }).from(_schema.customerOrders).where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.customerOrders.createdAt)).limit(pageSize).offset(offset);
        const orderIds = orderRows.map((row)=>row.id);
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
                const item = mapOrderItemRow(row);
                const existing = itemsByOrder.get(row.orderId) ?? [];
                existing.push(item);
                itemsByOrder.set(row.orderId, existing);
            }
        }
        const items = orderRows.map((row)=>{
            const order = mapOrderRow(row);
            order.items = itemsByOrder.get(row.id) ?? [];
            return order;
        });
        return {
            items,
            total: Number(total),
            page,
            pageSize
        };
    }
    async findAdminOne(id) {
        return this.findOne(id);
    }
    async updateStatus(id, status) {
        const updated = await this.db.update(_schema.customerOrders).set({
            status
        }).where((0, _drizzleorm.eq)(_schema.customerOrders.id, id)).returning({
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
            paymentReference: _schema.customerOrders.paymentReference,
            paymentNote: _schema.customerOrders.paymentNote,
            paidAt: _schema.customerOrders.paidAt,
            couponCode: _schema.customerOrders.couponCode,
            discountAmountAed: _schema.customerOrders.discountAmountAed,
            countryCode: _schema.customerOrders.countryCode,
            createdAt: _schema.customerOrders.createdAt
        });
        if (updated.length === 0) {
            throw new _common.NotFoundException('订单不存在');
        }
        const order = mapOrderRow(updated[0]);
        const itemRows = await this.db.select({
            id: _schema.orderItems.id,
            productId: _schema.orderItems.productId,
            productNameEn: _schema.orderItems.productNameEn,
            productNameZh: _schema.orderItems.productNameZh,
            productNameAr: _schema.orderItems.productNameAr,
            unitPriceAed: _schema.orderItems.unitPriceAed,
            quantity: _schema.orderItems.quantity,
            subtotalAed: _schema.orderItems.subtotalAed
        }).from(_schema.orderItems).where((0, _drizzleorm.eq)(_schema.orderItems.orderId, id));
        order.items = itemRows.map(mapOrderItemRow);
        return order;
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(OrdersService.name);
    }
};
OrdersService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], OrdersService);

//# sourceMappingURL=orders.service.js.map