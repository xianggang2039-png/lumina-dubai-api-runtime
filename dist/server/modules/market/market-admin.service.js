"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketAdminService", {
    enumerable: true,
    get: function() {
        return MarketAdminService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
const _marketplaceinterface = require("../../../shared/marketplace.interface");
const _money = require("./money");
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
let MarketAdminService = class MarketAdminService {
    async stats() {
        const since7d = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const [supply, demand, pending, matched, last7d] = await Promise.all([
            this.db.select({
                n: (0, _drizzleorm.count)()
            }).from(_schema.marketPosts).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marketPosts.type, 'supply'), (0, _drizzleorm.eq)(_schema.marketPosts.status, 'approved'))),
            this.db.select({
                n: (0, _drizzleorm.count)()
            }).from(_schema.marketPosts).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marketPosts.type, 'demand'), (0, _drizzleorm.eq)(_schema.marketPosts.status, 'approved'))),
            this.db.select({
                n: (0, _drizzleorm.count)()
            }).from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.status, 'pending')),
            this.db.select({
                n: (0, _drizzleorm.count)()
            }).from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.status, 'matched')),
            this.db.select({
                n: (0, _drizzleorm.count)()
            }).from(_schema.marketPosts).where((0, _drizzleorm.gte)(_schema.marketPosts.createdAt, since7d))
        ]);
        const heldRows = await this.db.select({
            escrowAmountAed: _schema.escrowOrders.escrowAmountAed
        }).from(_schema.escrowOrders).where((0, _drizzleorm.inArray)(_schema.escrowOrders.status, [
            ..._marketplaceinterface.ESCROW_HELD_STATUSES
        ]));
        const heldCents = heldRows.reduce((acc, r)=>acc + (0, _money.aedToCents)(r.escrowAmountAed), 0);
        const ledgerRows = await this.db.select({
            entryType: _schema.commissionLedger.entryType,
            amountAed: _schema.commissionLedger.amountAed,
            status: _schema.commissionLedger.status
        }).from(_schema.commissionLedger);
        let earnedCents = 0;
        for (const r of ledgerRows){
            const cents = (0, _money.aedToCents)(r.amountAed);
            if (r.entryType === 'commission_charge' && r.status === 'settled') earnedCents += cents;
            else if (r.entryType === 'commission_refund' && r.status === 'settled') earnedCents -= cents;
        }
        const openDisputes = await this.db.select({
            n: (0, _drizzleorm.count)()
        }).from(_schema.escrowDisputes).where((0, _drizzleorm.inArray)(_schema.escrowDisputes.status, [
            'open',
            'reviewing'
        ]));
        const releaseDue = await this.db.select({
            n: (0, _drizzleorm.count)()
        }).from(_schema.escrowOrders).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.escrowOrders.status, 'delivered'), (0, _drizzleorm.sql)`${_schema.escrowOrders.autoReleaseAt} IS NOT NULL`, (0, _drizzleorm.sql)`${_schema.escrowOrders.autoReleaseAt} < NOW()`));
        return {
            supplyCount: Number(supply[0]?.n ?? 0),
            demandCount: Number(demand[0]?.n ?? 0),
            pendingCount: Number(pending[0]?.n ?? 0),
            matchedCount: Number(matched[0]?.n ?? 0),
            escrowHeldAed: (0, _money.centsToAed)(heldCents),
            commissionEarnedAed: (0, _money.centsToAed)(earnedCents),
            openDisputes: Number(openDisputes[0]?.n ?? 0),
            releaseDueCount: Number(releaseDue[0]?.n ?? 0),
            last7dNewPosts: Number(last7d[0]?.n ?? 0)
        };
    }
    async listCommission(entryType, page = 1, pageSize = 20) {
        const conditions = [];
        if (entryType) conditions.push((0, _drizzleorm.eq)(_schema.commissionLedger.entryType, entryType));
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const [{ n: total }] = await this.db.select({
            n: (0, _drizzleorm.count)()
        }).from(_schema.commissionLedger).where(whereClause);
        const rows = await this.db.select().from(_schema.commissionLedger).where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.commissionLedger.createdAt)).limit(pageSize).offset((page - 1) * pageSize);
        const items = rows.map((r)=>({
                id: r.id,
                orderId: r.orderId ?? '',
                orderNo: r.orderNo ?? undefined,
                entryType: r.entryType,
                amountAed: String(r.amountAed),
                rateBps: r.rateBps,
                status: r.status,
                note: r.note ?? null,
                createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : String(r.createdAt),
                settledAt: r.settledAt ? r.settledAt instanceof Date ? r.settledAt.toISOString() : String(r.settledAt) : null
            }));
        return {
            items,
            total: Number(total),
            page,
            pageSize
        };
    }
    async listDisputes() {
        const rows = await this.db.select({
            id: _schema.escrowDisputes.id,
            orderId: _schema.escrowDisputes.orderId,
            orderNo: _schema.escrowOrders.orderNo,
            reason: _schema.escrowDisputes.reason,
            evidence: _schema.escrowDisputes.evidence,
            status: _schema.escrowDisputes.status,
            resolutionNote: _schema.escrowDisputes.resolutionNote,
            refundAmountAed: _schema.escrowDisputes.refundAmountAed,
            createdAt: _schema.escrowDisputes.createdAt,
            resolvedAt: _schema.escrowDisputes.resolvedAt
        }).from(_schema.escrowDisputes).leftJoin(_schema.escrowOrders, (0, _drizzleorm.eq)(_schema.escrowDisputes.orderId, _schema.escrowOrders.id)).orderBy((0, _drizzleorm.desc)(_schema.escrowDisputes.createdAt));
        return rows.map((r)=>({
                id: r.id,
                orderId: r.orderId,
                reason: r.reason,
                evidence: r.evidence ?? [],
                status: r.status,
                resolutionNote: r.resolutionNote ?? null,
                refundAmountAed: r.refundAmountAed != null ? String(r.refundAmountAed) : null,
                createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : String(r.createdAt),
                resolvedAt: r.resolvedAt ? r.resolvedAt instanceof Date ? r.resolvedAt.toISOString() : String(r.resolvedAt) : null
            }));
    }
    constructor(db){
        this.db = db;
    }
};
MarketAdminService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], MarketAdminService);

//# sourceMappingURL=market-admin.service.js.map