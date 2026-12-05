"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CategoriesService", {
    enumerable: true,
    get: function() {
        return CategoriesService;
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
let CategoriesService = class CategoriesService {
    async findAll() {
        const rows = await this.db.select({
            id: _schema.categories.id,
            nameEn: _schema.categories.nameEn,
            nameZh: _schema.categories.nameZh,
            nameAr: _schema.categories.nameAr,
            slug: _schema.categories.slug,
            sortOrder: _schema.categories.sortOrder,
            isActive: _schema.categories.isActive
        }).from(_schema.categories).orderBy((0, _drizzleorm.asc)(_schema.categories.sortOrder));
        return rows;
    }
    async findOne(id) {
        const rows = await this.db.select({
            id: _schema.categories.id,
            nameEn: _schema.categories.nameEn,
            nameZh: _schema.categories.nameZh,
            nameAr: _schema.categories.nameAr,
            slug: _schema.categories.slug,
            sortOrder: _schema.categories.sortOrder,
            isActive: _schema.categories.isActive
        }).from(_schema.categories).where((0, _drizzleorm.eq)(_schema.categories.id, id));
        if (rows.length === 0) {
            throw new _common.NotFoundException('分类不存在');
        }
        return rows[0];
    }
    async create(dto) {
        const inserted = await this.db.insert(_schema.categories).values({
            nameEn: dto.nameEn,
            nameZh: dto.nameZh,
            nameAr: dto.nameAr,
            slug: dto.slug,
            sortOrder: dto.sortOrder,
            isActive: dto.isActive
        }).returning({
            id: _schema.categories.id,
            nameEn: _schema.categories.nameEn,
            nameZh: _schema.categories.nameZh,
            nameAr: _schema.categories.nameAr,
            slug: _schema.categories.slug,
            sortOrder: _schema.categories.sortOrder,
            isActive: _schema.categories.isActive
        });
        return inserted[0];
    }
    async update(id, dto) {
        const patch = {};
        if (dto.nameEn !== undefined) patch.nameEn = dto.nameEn;
        if (dto.nameZh !== undefined) patch.nameZh = dto.nameZh;
        if (dto.nameAr !== undefined) patch.nameAr = dto.nameAr;
        if (dto.slug !== undefined) patch.slug = dto.slug;
        if (dto.sortOrder !== undefined) patch.sortOrder = dto.sortOrder;
        if (dto.isActive !== undefined) patch.isActive = dto.isActive;
        if (Object.keys(patch).length === 0) {
            return this.findOne(id);
        }
        const updated = await this.db.update(_schema.categories).set(patch).where((0, _drizzleorm.eq)(_schema.categories.id, id)).returning({
            id: _schema.categories.id,
            nameEn: _schema.categories.nameEn,
            nameZh: _schema.categories.nameZh,
            nameAr: _schema.categories.nameAr,
            slug: _schema.categories.slug,
            sortOrder: _schema.categories.sortOrder,
            isActive: _schema.categories.isActive
        });
        if (updated.length === 0) {
            throw new _common.NotFoundException('分类不存在');
        }
        return updated[0];
    }
    async remove(id) {
        const deleted = await this.db.delete(_schema.categories).where((0, _drizzleorm.eq)(_schema.categories.id, id)).returning({
            id: _schema.categories.id
        });
        if (deleted.length === 0) {
            throw new _common.NotFoundException('分类不存在');
        }
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(CategoriesService.name);
    }
};
CategoriesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], CategoriesService);

//# sourceMappingURL=categories.service.js.map