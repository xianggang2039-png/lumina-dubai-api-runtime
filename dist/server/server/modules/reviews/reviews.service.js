"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReviewsService", {
    enumerable: true,
    get: function() {
        return ReviewsService;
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
function mapReviewRow(row) {
    return {
        id: row.id,
        productId: row.productId,
        customerId: row.customerId ?? null,
        customerName: row.customerName ?? null,
        rating: row.rating,
        title: row.title ?? null,
        content: row.content ?? null,
        status: row.status,
        isVerified: row.isVerified,
        helpfulCount: row.helpfulCount,
        createdAt: row.createdAt.toISOString(),
        ...row.productNameEn !== undefined && row.productNameEn !== null ? {
            productNameEn: row.productNameEn
        } : {},
        ...row.productNameZh !== undefined && row.productNameZh !== null ? {
            productNameZh: row.productNameZh
        } : {},
        ...row.productNameAr !== undefined && row.productNameAr !== null ? {
            productNameAr: row.productNameAr
        } : {}
    };
}
let ReviewsService = class ReviewsService {
    async findApprovedByProduct(productId, page = 1, pageSize = 10) {
        const offset = (page - 1) * pageSize;
        const whereClause = (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.productReviews.productId, productId), (0, _drizzleorm.eq)(_schema.productReviews.status, 'approved'));
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.productReviews).where(whereClause);
        const rows = await this.db.select({
            id: _schema.productReviews.id,
            productId: _schema.productReviews.productId,
            customerId: _schema.productReviews.customerId,
            customerName: _schema.productReviews.customerName,
            rating: _schema.productReviews.rating,
            title: _schema.productReviews.title,
            content: _schema.productReviews.content,
            status: _schema.productReviews.status,
            isVerified: _schema.productReviews.isVerified,
            helpfulCount: _schema.productReviews.helpfulCount,
            createdAt: _schema.productReviews.createdAt
        }).from(_schema.productReviews).where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.productReviews.createdAt)).limit(pageSize).offset(offset);
        return {
            items: rows.map(mapReviewRow),
            total: Number(total),
            page,
            pageSize
        };
    }
    async findAdminList(params) {
        const page = params.page ?? 1;
        const pageSize = params.pageSize ?? 10;
        const offset = (page - 1) * pageSize;
        const conditions = [];
        if (params.productId) {
            conditions.push((0, _drizzleorm.eq)(_schema.productReviews.productId, params.productId));
        }
        if (params.status) {
            conditions.push((0, _drizzleorm.eq)(_schema.productReviews.status, params.status));
        }
        if (params.rating) {
            conditions.push((0, _drizzleorm.eq)(_schema.productReviews.rating, params.rating));
        }
        if (params.search) {
            const searchLower = `%${params.search.toLowerCase()}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.productReviews.title, searchLower), (0, _drizzleorm.ilike)(_schema.productReviews.content, searchLower), (0, _drizzleorm.ilike)(_schema.productReviews.customerName, searchLower)));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.productReviews).where(whereClause);
        const rows = await this.db.select({
            id: _schema.productReviews.id,
            productId: _schema.productReviews.productId,
            customerId: _schema.productReviews.customerId,
            customerName: _schema.productReviews.customerName,
            rating: _schema.productReviews.rating,
            title: _schema.productReviews.title,
            content: _schema.productReviews.content,
            status: _schema.productReviews.status,
            isVerified: _schema.productReviews.isVerified,
            helpfulCount: _schema.productReviews.helpfulCount,
            createdAt: _schema.productReviews.createdAt,
            productNameEn: _schema.products.nameEn,
            productNameZh: _schema.products.nameZh,
            productNameAr: _schema.products.nameAr
        }).from(_schema.productReviews).leftJoin(_schema.products, (0, _drizzleorm.eq)(_schema.productReviews.productId, _schema.products.id)).where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.productReviews.createdAt)).limit(pageSize).offset(offset);
        return {
            items: rows.map(mapReviewRow),
            total: Number(total),
            page,
            pageSize
        };
    }
    async findAdminOne(id) {
        const rows = await this.db.select({
            id: _schema.productReviews.id,
            productId: _schema.productReviews.productId,
            customerId: _schema.productReviews.customerId,
            customerName: _schema.productReviews.customerName,
            rating: _schema.productReviews.rating,
            title: _schema.productReviews.title,
            content: _schema.productReviews.content,
            status: _schema.productReviews.status,
            isVerified: _schema.productReviews.isVerified,
            helpfulCount: _schema.productReviews.helpfulCount,
            createdAt: _schema.productReviews.createdAt,
            productNameEn: _schema.products.nameEn,
            productNameZh: _schema.products.nameZh,
            productNameAr: _schema.products.nameAr
        }).from(_schema.productReviews).leftJoin(_schema.products, (0, _drizzleorm.eq)(_schema.productReviews.productId, _schema.products.id)).where((0, _drizzleorm.eq)(_schema.productReviews.id, id));
        if (rows.length === 0) {
            throw new _common.NotFoundException('评价不存在');
        }
        return mapReviewRow(rows[0]);
    }
    async updateStatus(id, status) {
        const updated = await this.db.update(_schema.productReviews).set({
            status
        }).where((0, _drizzleorm.eq)(_schema.productReviews.id, id)).returning({
            id: _schema.productReviews.id,
            productId: _schema.productReviews.productId,
            customerId: _schema.productReviews.customerId,
            customerName: _schema.productReviews.customerName,
            rating: _schema.productReviews.rating,
            title: _schema.productReviews.title,
            content: _schema.productReviews.content,
            status: _schema.productReviews.status,
            isVerified: _schema.productReviews.isVerified,
            helpfulCount: _schema.productReviews.helpfulCount,
            createdAt: _schema.productReviews.createdAt
        });
        if (updated.length === 0) {
            throw new _common.NotFoundException('评价不存在');
        }
        return this.findAdminOne(id);
    }
    async remove(id) {
        const deleted = await this.db.delete(_schema.productReviews).where((0, _drizzleorm.eq)(_schema.productReviews.id, id)).returning({
            id: _schema.productReviews.id
        });
        if (deleted.length === 0) {
            throw new _common.NotFoundException('评价不存在');
        }
    }
    constructor(db){
        this.db = db;
    }
};
ReviewsService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], ReviewsService);

//# sourceMappingURL=reviews.service.js.map