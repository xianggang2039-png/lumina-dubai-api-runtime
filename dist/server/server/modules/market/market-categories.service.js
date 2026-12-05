"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketCategoriesService", {
    enumerable: true,
    get: function() {
        return MarketCategoriesService;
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
let MarketCategoriesService = class MarketCategoriesService {
    async listActive() {
        const rows = await this.db.select({
            id: _schema.marketCategories.id,
            slug: _schema.marketCategories.slug,
            nameEn: _schema.marketCategories.nameEn,
            nameZh: _schema.marketCategories.nameZh,
            nameAr: _schema.marketCategories.nameAr,
            icon: _schema.marketCategories.icon,
            sortOrder: _schema.marketCategories.sortOrder,
            isActive: _schema.marketCategories.isActive,
            supplyCount: (0, _drizzleorm.sql)`COALESCE(SUM(CASE WHEN ${_schema.marketPosts.type} = 'supply' THEN 1 ELSE 0 END), 0)`,
            demandCount: (0, _drizzleorm.sql)`COALESCE(SUM(CASE WHEN ${_schema.marketPosts.type} = 'demand' THEN 1 ELSE 0 END), 0)`
        }).from(_schema.marketCategories).leftJoin(_schema.marketPosts, (0, _drizzleorm.eq)(_schema.marketPosts.categoryId, _schema.marketCategories.id)).where((0, _drizzleorm.eq)(_schema.marketCategories.isActive, true)).groupBy(_schema.marketCategories.id).orderBy((0, _drizzleorm.asc)(_schema.marketCategories.sortOrder));
        return rows.map((r)=>({
                id: r.id,
                slug: r.slug,
                nameEn: r.nameEn,
                nameZh: r.nameZh,
                nameAr: r.nameAr,
                icon: r.icon,
                sortOrder: r.sortOrder,
                isActive: r.isActive,
                supplyCount: Number(r.supplyCount) || 0,
                demandCount: Number(r.demandCount) || 0
            }));
    }
    constructor(db){
        this.db = db;
    }
};
MarketCategoriesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], MarketCategoriesService);

//# sourceMappingURL=market-categories.service.js.map