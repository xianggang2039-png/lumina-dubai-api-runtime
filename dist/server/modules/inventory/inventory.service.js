"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InventoryService", {
    enumerable: true,
    get: function() {
        return InventoryService;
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
let InventoryService = class InventoryService {
    async findLogs(params) {
        const page = params.page ?? 1;
        const pageSize = params.pageSize ?? 20;
        const offset = (page - 1) * pageSize;
        const conditions = [];
        if (params.productId) {
            conditions.push((0, _drizzleorm.eq)(_schema.inventoryLogs.productId, params.productId));
        }
        if (params.changeType) {
            conditions.push((0, _drizzleorm.eq)(_schema.inventoryLogs.changeType, params.changeType));
        }
        if (params.search) {
            const searchTerm = `%${params.search}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.products.nameEn, searchTerm), (0, _drizzleorm.ilike)(_schema.products.nameZh, searchTerm), (0, _drizzleorm.ilike)(_schema.products.nameAr, searchTerm), (0, _drizzleorm.ilike)(_schema.inventoryLogs.reason, searchTerm)));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const baseQuery = this.db.select().from(_schema.inventoryLogs).leftJoin(_schema.products, (0, _drizzleorm.eq)(_schema.inventoryLogs.productId, _schema.products.id));
        const rows = await baseQuery.where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.inventoryLogs.createdAt)).limit(pageSize).offset(offset);
        const countResult = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.inventoryLogs).leftJoin(_schema.products, (0, _drizzleorm.eq)(_schema.inventoryLogs.productId, _schema.products.id)).where(whereClause);
        const items = rows.map((row)=>{
            const log = row.inventory_logs;
            const prod = row.products;
            return {
                id: log.id,
                productId: log.productId,
                changeType: log.changeType,
                quantityChange: log.quantityChange,
                quantityBefore: log.quantityBefore,
                quantityAfter: log.quantityAfter,
                reason: log.reason,
                referenceNo: log.referenceNo,
                operatorName: log.operatorName,
                createdAt: log.createdAt.toISOString(),
                productNameEn: prod?.nameEn,
                productNameZh: prod?.nameZh,
                productNameAr: prod?.nameAr
            };
        });
        return {
            items,
            total: Number(countResult[0]?.count ?? 0),
            page,
            pageSize
        };
    }
    async getLowStock(params) {
        const threshold = params.threshold ?? 10;
        const rows = await this.db.select().from(_schema.products).leftJoin(_schema.categories, (0, _drizzleorm.eq)(_schema.products.categoryId, _schema.categories.id)).where((0, _drizzleorm.and)((0, _drizzleorm.lt)(_schema.products.stock, threshold), (0, _drizzleorm.eq)(_schema.products.isActive, true))).orderBy(_schema.products.stock);
        return rows.map((row)=>{
            const prod = row.products;
            const cat = row.categories;
            return {
                id: prod.id,
                nameEn: prod.nameEn,
                nameZh: prod.nameZh,
                nameAr: prod.nameAr,
                stock: prod.stock,
                imageUrl: prod.imageUrl,
                categoryNameEn: cat?.nameEn,
                categoryNameZh: cat?.nameZh,
                categoryNameAr: cat?.nameAr
            };
        });
    }
    async getLowStockCount(params) {
        const threshold = params.threshold ?? 10;
        const result = await this.db.select({
            count: (0, _drizzleorm.count)()
        }).from(_schema.products).where((0, _drizzleorm.and)((0, _drizzleorm.lt)(_schema.products.stock, threshold), (0, _drizzleorm.eq)(_schema.products.isActive, true)));
        return {
            count: Number(result[0]?.count ?? 0)
        };
    }
    async adjustStock(dto, operatorName) {
        return this.db.transaction(async (tx)=>{
            const productRows = await tx.select().from(_schema.products).where((0, _drizzleorm.eq)(_schema.products.id, dto.productId)).for('update');
            if (productRows.length === 0) {
                throw new _common.NotFoundException('商品不存在');
            }
            const product = productRows[0];
            const currentStock = product.stock;
            let newStock;
            let quantityChange;
            switch(dto.changeType){
                case 'purchase_in':
                case 'return':
                    newStock = currentStock + dto.quantity;
                    quantityChange = dto.quantity;
                    break;
                case 'sale_out':
                case 'loss':
                    newStock = currentStock - dto.quantity;
                    quantityChange = -dto.quantity;
                    break;
                case 'adjust':
                    newStock = dto.quantity;
                    quantityChange = dto.quantity - currentStock;
                    break;
                default:
                    throw new _common.BadRequestException('无效的库存变动类型');
            }
            if (newStock < 0) {
                throw new _common.BadRequestException('库存不足，扣减后库存不能为负数');
            }
            const updated = await tx.update(_schema.products).set({
                stock: newStock
            }).where((0, _drizzleorm.eq)(_schema.products.id, dto.productId)).returning({
                id: _schema.products.id
            });
            if (updated.length === 0) {
                throw new _common.NotFoundException('商品不存在');
            }
            const logRows = await tx.insert(_schema.inventoryLogs).values({
                productId: dto.productId,
                changeType: dto.changeType,
                quantityChange,
                quantityBefore: currentStock,
                quantityAfter: newStock,
                reason: dto.reason ?? null,
                operatorName: operatorName ?? null
            }).returning();
            const log = logRows[0];
            return {
                id: log.id,
                productId: log.productId,
                changeType: log.changeType,
                quantityChange: log.quantityChange,
                quantityBefore: log.quantityBefore,
                quantityAfter: log.quantityAfter,
                reason: log.reason,
                referenceNo: log.referenceNo,
                operatorName: log.operatorName,
                createdAt: log.createdAt.toISOString(),
                productNameEn: product.nameEn,
                productNameZh: product.nameZh,
                productNameAr: product.nameAr
            };
        });
    }
    constructor(db){
        this.db = db;
    }
};
InventoryService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], InventoryService);

//# sourceMappingURL=inventory.service.js.map