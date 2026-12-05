"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProductsService", {
    enumerable: true,
    get: function() {
        return ProductsService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
const _settingsservice = require("../settings/settings.service");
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
let ProductsService = class ProductsService {
    async findList(params, includePrivate = true) {
        const page = params.page ?? 1;
        const pageSize = params.pageSize ?? 12;
        const offset = (page - 1) * pageSize;
        const conditions = [];
        if (params.categoryId) {
            conditions.push((0, _drizzleorm.eq)(_schema.products.categoryId, params.categoryId));
        }
        if (params.search) {
            const searchLower = `%${params.search.toLowerCase()}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.products.nameEn, searchLower), (0, _drizzleorm.ilike)(_schema.products.nameZh, searchLower), (0, _drizzleorm.ilike)(_schema.products.nameAr, searchLower)));
        }
        if (params.isFeatured !== undefined) {
            conditions.push((0, _drizzleorm.eq)(_schema.products.isFeatured, params.isFeatured));
        }
        if (params.minPrice !== undefined) {
            conditions.push((0, _drizzleorm.gte)(_schema.products.salePriceAed, String(params.minPrice)));
        }
        if (params.maxPrice !== undefined) {
            conditions.push((0, _drizzleorm.lte)(_schema.products.salePriceAed, String(params.maxPrice)));
        }
        if (params.stockMin !== undefined) {
            conditions.push((0, _drizzleorm.gte)(_schema.products.stock, params.stockMin));
        }
        if (params.isActive !== undefined) {
            conditions.push((0, _drizzleorm.eq)(_schema.products.isActive, params.isActive));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.products).where(whereClause);
        const rows = await this.db.select({
            id: _schema.products.id,
            categoryId: _schema.products.categoryId,
            nameEn: _schema.products.nameEn,
            nameZh: _schema.products.nameZh,
            nameAr: _schema.products.nameAr,
            descriptionEn: _schema.products.descriptionEn,
            descriptionZh: _schema.products.descriptionZh,
            descriptionAr: _schema.products.descriptionAr,
            purchasePriceCny: _schema.products.purchasePriceCny,
            salePriceAed: _schema.products.salePriceAed,
            discountPercent: _schema.products.discountPercent,
            stock: _schema.products.stock,
            imageUrl: _schema.products.imageUrl,
            detailImages: _schema.products.detailImages,
            tags: _schema.products.tags,
            isActive: _schema.products.isActive,
            isFeatured: _schema.products.isFeatured,
            sortOrder: _schema.products.sortOrder,
            pddUrl: _schema.products.pddUrl,
            categoryNameEn: _schema.categories.nameEn,
            categoryNameZh: _schema.categories.nameZh,
            categoryNameAr: _schema.categories.nameAr
        }).from(_schema.products).leftJoin(_schema.categories, (0, _drizzleorm.eq)(_schema.products.categoryId, _schema.categories.id)).where(whereClause)// 首页精选：按后台设定的 sort_order 降序（值越大越靠前），其余按上新时间
        .orderBy(params.isFeatured ? (0, _drizzleorm.desc)(_schema.products.sortOrder) : (0, _drizzleorm.desc)(_schema.products.createdAt), (0, _drizzleorm.desc)(_schema.products.createdAt)).limit(pageSize).offset(offset);
        const items = rows.map((row)=>{
            const item = {
                id: row.id,
                categoryId: row.categoryId ?? null,
                nameEn: row.nameEn,
                nameZh: row.nameZh,
                nameAr: row.nameAr,
                descriptionEn: row.descriptionEn,
                descriptionZh: row.descriptionZh,
                descriptionAr: row.descriptionAr,
                salePriceAed: String(row.salePriceAed),
                discountPercent: String(row.discountPercent ?? 0),
                stock: row.stock,
                imageUrl: row.imageUrl,
                detailImages: row.detailImages ?? [],
                tags: row.tags ?? [],
                isActive: row.isActive,
                isFeatured: row.isFeatured,
                sortOrder: row.sortOrder ?? 0,
                categoryNameEn: row.categoryNameEn ?? undefined,
                categoryNameZh: row.categoryNameZh ?? undefined,
                categoryNameAr: row.categoryNameAr ?? undefined
            };
            if (includePrivate) {
                item.purchasePriceCny = String(row.purchasePriceCny);
                item.pddUrl = row.pddUrl ?? undefined;
            }
            return item;
        });
        return {
            items,
            total: Number(total),
            page,
            pageSize
        };
    }
    async findOne(id, includePrivate = true) {
        const rows = await this.db.select({
            id: _schema.products.id,
            categoryId: _schema.products.categoryId,
            nameEn: _schema.products.nameEn,
            nameZh: _schema.products.nameZh,
            nameAr: _schema.products.nameAr,
            descriptionEn: _schema.products.descriptionEn,
            descriptionZh: _schema.products.descriptionZh,
            descriptionAr: _schema.products.descriptionAr,
            purchasePriceCny: _schema.products.purchasePriceCny,
            salePriceAed: _schema.products.salePriceAed,
            discountPercent: _schema.products.discountPercent,
            stock: _schema.products.stock,
            imageUrl: _schema.products.imageUrl,
            detailImages: _schema.products.detailImages,
            tags: _schema.products.tags,
            isActive: _schema.products.isActive,
            isFeatured: _schema.products.isFeatured,
            pddUrl: _schema.products.pddUrl,
            categoryNameEn: _schema.categories.nameEn,
            categoryNameZh: _schema.categories.nameZh,
            categoryNameAr: _schema.categories.nameAr
        }).from(_schema.products).leftJoin(_schema.categories, (0, _drizzleorm.eq)(_schema.products.categoryId, _schema.categories.id)).where((0, _drizzleorm.eq)(_schema.products.id, id));
        if (rows.length === 0) {
            throw new _common.NotFoundException('产品不存在');
        }
        const row = rows[0];
        const item = {
            id: row.id,
            categoryId: row.categoryId ?? null,
            nameEn: row.nameEn,
            nameZh: row.nameZh,
            nameAr: row.nameAr,
            descriptionEn: row.descriptionEn,
            descriptionZh: row.descriptionZh,
            descriptionAr: row.descriptionAr,
            salePriceAed: String(row.salePriceAed),
            discountPercent: String(row.discountPercent ?? 0),
            stock: row.stock,
            imageUrl: row.imageUrl,
            detailImages: row.detailImages ?? [],
            tags: row.tags ?? [],
            isActive: row.isActive,
            isFeatured: row.isFeatured,
            categoryNameEn: row.categoryNameEn ?? undefined,
            categoryNameZh: row.categoryNameZh ?? undefined,
            categoryNameAr: row.categoryNameAr ?? undefined
        };
        if (includePrivate) {
            item.purchasePriceCny = String(row.purchasePriceCny);
            item.pddUrl = row.pddUrl ?? undefined;
        }
        return item;
    }
    /** 公开详情：去掉采购价与供应链链接 */ async findPublicOne(id) {
        return await this.findOne(id, false);
    }
    /** 公开列表：去掉采购价与供应链链接 */ async findPublicList(params) {
        return await this.findList(params, false);
    }
    async create(dto) {
        let salePriceAed;
        if (dto.salePriceAed !== undefined) {
            salePriceAed = dto.salePriceAed;
        } else {
            const multiplier = await this.settingsService.getPriceMultiplier();
            salePriceAed = Math.round(dto.purchasePriceCny * multiplier * 100) / 100;
        }
        const inserted = await this.db.insert(_schema.products).values({
            categoryId: dto.categoryId ?? undefined,
            nameEn: dto.nameEn,
            nameZh: dto.nameZh,
            nameAr: dto.nameAr,
            descriptionEn: dto.descriptionEn,
            descriptionZh: dto.descriptionZh,
            descriptionAr: dto.descriptionAr,
            purchasePriceCny: String(dto.purchasePriceCny),
            salePriceAed: String(salePriceAed),
            stock: dto.stock,
            imageUrl: dto.imageUrl,
            detailImages: dto.detailImages ?? [],
            tags: dto.tags ?? [],
            pddUrl: dto.pddUrl,
            isActive: dto.isActive,
            isFeatured: dto.isFeatured
        }).returning({
            id: _schema.products.id,
            categoryId: _schema.products.categoryId,
            nameEn: _schema.products.nameEn,
            nameZh: _schema.products.nameZh,
            nameAr: _schema.products.nameAr,
            descriptionEn: _schema.products.descriptionEn,
            descriptionZh: _schema.products.descriptionZh,
            descriptionAr: _schema.products.descriptionAr,
            purchasePriceCny: _schema.products.purchasePriceCny,
            salePriceAed: _schema.products.salePriceAed,
            discountPercent: _schema.products.discountPercent,
            stock: _schema.products.stock,
            imageUrl: _schema.products.imageUrl,
            detailImages: _schema.products.detailImages,
            tags: _schema.products.tags,
            isActive: _schema.products.isActive,
            isFeatured: _schema.products.isFeatured,
            pddUrl: _schema.products.pddUrl
        });
        const row = inserted[0];
        return {
            id: row.id,
            categoryId: row.categoryId ?? null,
            nameEn: row.nameEn,
            nameZh: row.nameZh,
            nameAr: row.nameAr,
            descriptionEn: row.descriptionEn,
            descriptionZh: row.descriptionZh,
            descriptionAr: row.descriptionAr,
            purchasePriceCny: String(row.purchasePriceCny),
            salePriceAed: String(row.salePriceAed),
            discountPercent: String(row.discountPercent ?? 0),
            stock: row.stock,
            imageUrl: row.imageUrl,
            detailImages: row.detailImages ?? [],
            tags: row.tags ?? [],
            isActive: row.isActive,
            isFeatured: row.isFeatured,
            pddUrl: row.pddUrl ?? undefined
        };
    }
    async reorder(items) {
        const list = items.filter((x)=>x && typeof x.id === 'string' && x.id.length > 0);
        if (list.length === 0) {
            return {
                updatedCount: 0
            };
        }
        // 首页商品整体重排：在一个事务里按给定位次写回，避免前端逐条请求
        await this.db.transaction(async (tx)=>{
            for (const item of list){
                await tx.update(_schema.products).set({
                    sortOrder: Math.trunc(Number(item.sortOrder) || 0)
                }).where((0, _drizzleorm.eq)(_schema.products.id, item.id));
            }
        });
        return {
            updatedCount: list.length
        };
    }
    async update(id, dto) {
        const patch = {};
        if (dto.categoryId !== undefined) {
            patch.categoryId = dto.categoryId ?? undefined;
        }
        if (dto.nameEn !== undefined) patch.nameEn = dto.nameEn;
        if (dto.nameZh !== undefined) patch.nameZh = dto.nameZh;
        if (dto.nameAr !== undefined) patch.nameAr = dto.nameAr;
        if (dto.descriptionEn !== undefined) patch.descriptionEn = dto.descriptionEn;
        if (dto.descriptionZh !== undefined) patch.descriptionZh = dto.descriptionZh;
        if (dto.descriptionAr !== undefined) patch.descriptionAr = dto.descriptionAr;
        if (dto.purchasePriceCny !== undefined) {
            patch.purchasePriceCny = String(dto.purchasePriceCny);
        }
        if (dto.salePriceAed !== undefined) {
            patch.salePriceAed = String(dto.salePriceAed);
        }
        if (dto.discountPercent !== undefined) {
            patch.discountPercent = String(dto.discountPercent);
        }
        if (dto.stock !== undefined) patch.stock = dto.stock;
        if (dto.imageUrl !== undefined) patch.imageUrl = dto.imageUrl;
        if (dto.detailImages !== undefined) patch.detailImages = dto.detailImages;
        if (dto.tags !== undefined) patch.tags = dto.tags;
        if (dto.pddUrl !== undefined) patch.pddUrl = dto.pddUrl;
        if (dto.isActive !== undefined) patch.isActive = dto.isActive;
        if (dto.isFeatured !== undefined) patch.isFeatured = dto.isFeatured;
        if (dto.sortOrder !== undefined) patch.sortOrder = Number(dto.sortOrder) || 0;
        if (Object.keys(patch).length === 0) {
            return this.findOne(id);
        }
        const updated = await this.db.update(_schema.products).set(patch).where((0, _drizzleorm.eq)(_schema.products.id, id)).returning({
            id: _schema.products.id,
            categoryId: _schema.products.categoryId,
            nameEn: _schema.products.nameEn,
            nameZh: _schema.products.nameZh,
            nameAr: _schema.products.nameAr,
            descriptionEn: _schema.products.descriptionEn,
            descriptionZh: _schema.products.descriptionZh,
            descriptionAr: _schema.products.descriptionAr,
            purchasePriceCny: _schema.products.purchasePriceCny,
            salePriceAed: _schema.products.salePriceAed,
            discountPercent: _schema.products.discountPercent,
            stock: _schema.products.stock,
            imageUrl: _schema.products.imageUrl,
            detailImages: _schema.products.detailImages,
            tags: _schema.products.tags,
            isActive: _schema.products.isActive,
            isFeatured: _schema.products.isFeatured,
            pddUrl: _schema.products.pddUrl
        });
        if (updated.length === 0) {
            throw new _common.NotFoundException('产品不存在');
        }
        const row = updated[0];
        return {
            id: row.id,
            categoryId: row.categoryId ?? null,
            nameEn: row.nameEn,
            nameZh: row.nameZh,
            nameAr: row.nameAr,
            descriptionEn: row.descriptionEn,
            descriptionZh: row.descriptionZh,
            descriptionAr: row.descriptionAr,
            purchasePriceCny: String(row.purchasePriceCny),
            salePriceAed: String(row.salePriceAed),
            discountPercent: String(row.discountPercent ?? 0),
            stock: row.stock,
            imageUrl: row.imageUrl,
            detailImages: row.detailImages ?? [],
            tags: row.tags ?? [],
            isActive: row.isActive,
            isFeatured: row.isFeatured,
            pddUrl: row.pddUrl ?? undefined
        };
    }
    async remove(id) {
        const deleted = await this.db.delete(_schema.products).where((0, _drizzleorm.eq)(_schema.products.id, id)).returning({
            id: _schema.products.id
        });
        if (deleted.length === 0) {
            throw new _common.NotFoundException('产品不存在');
        }
    }
    async batchImport(items) {
        if (items.length > 20) {
            throw new _common.BadRequestException('一次最多导入 20 个产品');
        }
        const multiplier = await this.settingsService.getPriceMultiplier();
        const results = [];
        let successCount = 0;
        let failedCount = 0;
        for(let i = 0; i < items.length; i += 1){
            const item = items[i];
            try {
                if (!item.nameEn?.trim()) {
                    throw new Error('英文名不能为空');
                }
                if (!item.nameZh?.trim()) {
                    throw new Error('中文名不能为空');
                }
                if (item.purchasePriceCny < 0 || isNaN(item.purchasePriceCny)) {
                    throw new Error('采购价无效');
                }
                const salePriceAed = item.salePriceAed !== undefined ? item.salePriceAed : Math.round(item.purchasePriceCny * multiplier * 100) / 100;
                const inserted = await this.db.insert(_schema.products).values({
                    categoryId: item.categoryId,
                    nameEn: item.nameEn,
                    nameZh: item.nameZh,
                    nameAr: item.nameAr ?? item.nameEn,
                    descriptionEn: item.descriptionEn ?? '',
                    descriptionZh: item.descriptionZh ?? '',
                    descriptionAr: item.descriptionAr ?? '',
                    purchasePriceCny: String(item.purchasePriceCny),
                    salePriceAed: String(salePriceAed),
                    stock: item.stock ?? 100,
                    imageUrl: item.imageUrl ?? '',
                    detailImages: item.detailImages ?? [],
                    tags: item.tags ?? [],
                    pddUrl: item.pddUrl,
                    isActive: item.isActive ?? true,
                    isFeatured: false
                }).returning({
                    id: _schema.products.id
                });
                successCount += 1;
                results.push({
                    index: i,
                    success: true,
                    productId: inserted[0].id
                });
            } catch (error) {
                failedCount += 1;
                const message = error instanceof Error ? error.message : '未知错误';
                results.push({
                    index: i,
                    success: false,
                    error: message
                });
                this.logger.warn(`第 ${i + 1} 条导入失败：${message}`);
            }
        }
        return {
            successCount,
            failedCount,
            results
        };
    }
    async recalculatePrices(categoryId) {
        const multiplier = await this.settingsService.getPriceMultiplier();
        const multiplierStr = String(Math.round(multiplier * 100) / 100);
        const conditions = [];
        if (categoryId) {
            conditions.push((0, _drizzleorm.eq)(_schema.products.categoryId, categoryId));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const updated = await this.db.update(_schema.products).set({
            salePriceAed: (0, _drizzleorm.sql)`ROUND((${_schema.products.purchasePriceCny} * ${multiplierStr})::numeric, 2)`
        }).where(whereClause).returning({
            id: _schema.products.id
        });
        return updated.length;
    }
    async setDiscount(id, discountPercent) {
        const updated = await this.db.update(_schema.products).set({
            discountPercent: String(discountPercent)
        }).where((0, _drizzleorm.eq)(_schema.products.id, id)).returning({
            id: _schema.products.id
        });
        if (updated.length === 0) {
            throw new _common.NotFoundException('产品不存在');
        }
        return this.findOne(id);
    }
    async bulkDiscount(discountPercent, ids) {
        const whereClause = ids && ids.length > 0 ? (0, _drizzleorm.inArray)(_schema.products.id, ids) : undefined;
        const updated = await this.db.update(_schema.products).set({
            discountPercent: String(discountPercent)
        }).where(whereClause).returning({
            id: _schema.products.id
        });
        return {
            updated: updated.length
        };
    }
    async batchToggle(ids, isActive) {
        if (ids.length === 0) {
            return 0;
        }
        const updated = await this.db.update(_schema.products).set({
            isActive
        }).where((0, _drizzleorm.inArray)(_schema.products.id, ids)).returning({
            id: _schema.products.id
        });
        return updated.length;
    }
    constructor(db, settingsService){
        this.db = db;
        this.settingsService = settingsService;
        this.logger = new _common.Logger(ProductsService.name);
    }
};
ProductsService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase,
        typeof _settingsservice.SettingsService === "undefined" ? Object : _settingsservice.SettingsService
    ])
], ProductsService);

//# sourceMappingURL=products.service.js.map