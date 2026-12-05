"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardService", {
    enumerable: true,
    get: function() {
        return DashboardService;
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
        paymentReference: null,
        paymentNote: null,
        paidAt: null,
        couponCode: null,
        discountAmountAed: '0',
        countryCode: '971',
        createdAt: row.createdAt.toISOString(),
        items: []
    };
}
let DashboardService = class DashboardService {
    async getStats() {
        const revenueResult = await this.db.select({
            total: (0, _drizzleorm.sql)`COALESCE(SUM(${_schema.customerOrders.totalAmountAed}), 0)`
        }).from(_schema.customerOrders).where((0, _drizzleorm.eq)(_schema.customerOrders.paymentStatus, 'paid'));
        const totalRevenueAed = String(revenueResult[0]?.total ?? '0');
        const ordersCountResult = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.customerOrders);
        const totalOrders = Number(ordersCountResult[0].count);
        const productsCountResult = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.products);
        const totalProducts = Number(productsCountResult[0].count);
        const customersCountResult = await this.db.select({
            count: (0, _drizzleorm.sql)`COUNT(DISTINCT ${_schema.customerOrders.customerEmail})`
        }).from(_schema.customerOrders);
        const totalCustomers = Number(customersCountResult[0].count);
        const couponsCountResult = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.coupons);
        const totalCoupons = Number(couponsCountResult[0].count);
        const pendingReviewsResult = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.productReviews).where((0, _drizzleorm.eq)(_schema.productReviews.status, 'pending'));
        const pendingReviews = Number(pendingReviewsResult[0].count);
        const lowStockResult = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.products).where((0, _drizzleorm.sql)`${_schema.products.stock} < 10`);
        const lowStockCount = Number(lowStockResult[0].count);
        const recentOrderRows = await this.db.select({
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
        }).from(_schema.customerOrders).orderBy((0, _drizzleorm.desc)(_schema.customerOrders.createdAt)).limit(5);
        const recentOrderIds = recentOrderRows.map((row)=>row.id);
        let itemsByOrder = new Map();
        if (recentOrderIds.length > 0) {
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
            }).from(_schema.orderItems).where((0, _drizzleorm.inArray)(_schema.orderItems.orderId, recentOrderIds));
            for (const row of itemRows){
                const item = {
                    id: row.id,
                    productId: row.productId ?? null,
                    productNameEn: row.productNameEn,
                    productNameZh: row.productNameZh,
                    productNameAr: row.productNameAr,
                    unitPriceAed: String(row.unitPriceAed),
                    quantity: row.quantity,
                    subtotalAed: String(row.subtotalAed)
                };
                const existing = itemsByOrder.get(row.orderId) ?? [];
                existing.push(item);
                itemsByOrder.set(row.orderId, existing);
            }
        }
        const recentOrders = recentOrderRows.map((row)=>{
            const order = mapOrderRow(row);
            order.items = itemsByOrder.get(row.id) ?? [];
            return order;
        });
        const topProductRows = await this.db.select({
            productId: _schema.orderItems.productId,
            totalSold: (0, _drizzleorm.sql)`SUM(${_schema.orderItems.quantity})`,
            totalRevenueAed: (0, _drizzleorm.sql)`SUM(${_schema.orderItems.subtotalAed})`
        }).from(_schema.orderItems).innerJoin(_schema.products, (0, _drizzleorm.eq)(_schema.orderItems.productId, _schema.products.id)).groupBy(_schema.orderItems.productId).orderBy((0, _drizzleorm.desc)((0, _drizzleorm.sql)`SUM(${_schema.orderItems.quantity})`)).limit(5);
        const topProductIds = topProductRows.map((row)=>row.productId).filter((id)=>id !== null);
        let productNameMap = new Map();
        if (topProductIds.length > 0) {
            const nameRows = await this.db.select({
                id: _schema.products.id,
                nameEn: _schema.products.nameEn,
                nameZh: _schema.products.nameZh,
                nameAr: _schema.products.nameAr
            }).from(_schema.products).where((0, _drizzleorm.inArray)(_schema.products.id, topProductIds));
            for (const row of nameRows){
                productNameMap.set(row.id, {
                    nameEn: row.nameEn,
                    nameZh: row.nameZh,
                    nameAr: row.nameAr
                });
            }
        }
        const topProducts = topProductRows.map((row)=>{
            const names = productNameMap.get(row.productId ?? '') ?? {
                nameEn: '',
                nameZh: '',
                nameAr: ''
            };
            return {
                productId: row.productId ?? '',
                nameEn: names.nameEn,
                nameZh: names.nameZh,
                nameAr: names.nameAr,
                totalSold: Number(row.totalSold),
                totalRevenueAed: String(row.totalRevenueAed)
            };
        });
        const salesTrend = await this.getSalesTrend({
            days: 7
        });
        const categorySales = await this.getCategorySales();
        // ── 今日统计（本地时区 UTC+4，与 Muscat/Dubai 一致） ──
        const now = new Date();
        const muscatOffsetMs = 4 * 60 * 60 * 1000;
        const muscatNow = new Date(now.getTime() + muscatOffsetMs);
        const muscatDay = muscatNow.toISOString().slice(0, 10);
        const startOfTodayUtc = new Date(muscatDay + 'T00:00:00.000Z');
        const startOfTodayMuscat = new Date(startOfTodayUtc.getTime() - muscatOffsetMs);
        const todayOrdersResult = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.customerOrders).where((0, _drizzleorm.gte)(_schema.customerOrders.createdAt, startOfTodayMuscat));
        const todayOrders = Number(todayOrdersResult[0].count);
        const todaySalesResult = await this.db.select({
            total: (0, _drizzleorm.sql)`COALESCE(SUM(${_schema.customerOrders.totalAmountAed}), 0)`
        }).from(_schema.customerOrders).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.customerOrders.paymentStatus, 'paid'), (0, _drizzleorm.gte)(_schema.customerOrders.createdAt, startOfTodayMuscat)));
        const todaySalesAed = String(todaySalesResult[0]?.total ?? '0');
        const todayRegResult = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.customers).where((0, _drizzleorm.gte)(_schema.customers.createdAt, startOfTodayMuscat));
        const todayRegistrations = Number(todayRegResult[0].count);
        let todayBookings = 0;
        try {
            const bookingRows = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM bookings WHERE _created_at >= ${startOfTodayMuscat}`);
            todayBookings = Number(bookingRows[0]?.n ?? 0);
        } catch  {
            // bookings 表未就绪时降级为 0
            todayBookings = 0;
        }
        return {
            totalRevenueAed,
            totalOrders,
            totalProducts,
            totalCustomers,
            totalCoupons,
            pendingReviews,
            lowStockCount,
            todayRegistrations,
            todayOrders,
            todaySalesAed,
            todayBookings,
            recentOrders,
            topProducts,
            salesTrend,
            categorySales
        };
    }
    async getSalesTrend(params) {
        const days = params.days ?? 7;
        const now = new Date();
        const endOfToday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59, 999));
        const startDate = new Date(endOfToday);
        startDate.setUTCDate(startDate.getUTCDate() - (days - 1));
        startDate.setUTCHours(0, 0, 0, 0);
        const rows = await this.db.select({
            date: (0, _drizzleorm.sql)`to_char(${_schema.customerOrders.createdAt} at time zone 'Asia/Shanghai', 'YYYY-MM-DD')`,
            revenueAed: (0, _drizzleorm.sql)`COALESCE(SUM(${_schema.customerOrders.totalAmountAed}), 0)`,
            orders: (0, _drizzleorm.sql)`COUNT(*)`
        }).from(_schema.customerOrders).where((0, _drizzleorm.and)((0, _drizzleorm.gte)(_schema.customerOrders.createdAt, startDate), (0, _drizzleorm.lt)(_schema.customerOrders.createdAt, endOfToday), (0, _drizzleorm.sql)`${_schema.customerOrders.status} <> 'cancelled'`)).groupBy((0, _drizzleorm.sql)`to_char(${_schema.customerOrders.createdAt} at time zone 'Asia/Shanghai', 'YYYY-MM-DD')`).orderBy((0, _drizzleorm.sql)`to_char(${_schema.customerOrders.createdAt} at time zone 'Asia/Shanghai', 'YYYY-MM-DD')`);
        // Fill missing days with zero
        const resultMap = new Map();
        for (const row of rows){
            resultMap.set(row.date, {
                revenueAed: String(row.revenueAed),
                orders: Number(row.orders)
            });
        }
        const result = [];
        for(let i = 0; i < days; i++){
            const d = new Date(startDate);
            d.setUTCDate(d.getUTCDate() + i);
            // Convert UTC date to Asia/Shanghai date string
            const shanghaiDate = new Date(d.getTime() + 8 * 60 * 60 * 1000);
            const dateStr = shanghaiDate.toISOString().slice(0, 10);
            const entry = resultMap.get(dateStr) ?? {
                revenueAed: '0',
                orders: 0
            };
            result.push({
                date: dateStr,
                revenueAed: entry.revenueAed,
                orders: entry.orders
            });
        }
        return result;
    }
    async getCategorySales() {
        // Total revenue from valid orders
        const totalResult = await this.db.select({
            total: (0, _drizzleorm.sql)`COALESCE(SUM(${_schema.orderItems.subtotalAed}), 0)`
        }).from(_schema.orderItems).innerJoin(_schema.customerOrders, (0, _drizzleorm.eq)(_schema.orderItems.orderId, _schema.customerOrders.id)).where((0, _drizzleorm.sql)`${_schema.customerOrders.status} IN ('processing', 'shipped', 'completed')`);
        const totalRevenue = Number(totalResult[0]?.total ?? 0);
        if (totalRevenue === 0) {
            return [];
        }
        const rows = await this.db.select({
            categoryId: _schema.categories.id,
            nameEn: _schema.categories.nameEn,
            nameZh: _schema.categories.nameZh,
            nameAr: _schema.categories.nameAr,
            revenueAed: (0, _drizzleorm.sql)`COALESCE(SUM(${_schema.orderItems.subtotalAed}), 0)`
        }).from(_schema.orderItems).innerJoin(_schema.customerOrders, (0, _drizzleorm.eq)(_schema.orderItems.orderId, _schema.customerOrders.id)).innerJoin(_schema.products, (0, _drizzleorm.eq)(_schema.orderItems.productId, _schema.products.id)).innerJoin(_schema.categories, (0, _drizzleorm.eq)(_schema.products.categoryId, _schema.categories.id)).where((0, _drizzleorm.sql)`${_schema.customerOrders.status} IN ('processing', 'shipped', 'completed')`).groupBy(_schema.categories.id, _schema.categories.nameEn, _schema.categories.nameZh, _schema.categories.nameAr).orderBy((0, _drizzleorm.desc)((0, _drizzleorm.sql)`SUM(${_schema.orderItems.subtotalAed})`));
        return rows.map((row)=>({
                categoryId: row.categoryId,
                nameEn: row.nameEn,
                nameZh: row.nameZh,
                nameAr: row.nameAr,
                revenueAed: String(row.revenueAed),
                percentage: Math.round(Number(row.revenueAed) / totalRevenue * 10000) / 100
            }));
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(DashboardService.name);
    }
};
DashboardService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], DashboardService);

//# sourceMappingURL=dashboard.service.js.map