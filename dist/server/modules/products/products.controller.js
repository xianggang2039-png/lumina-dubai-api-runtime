"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProductsController", {
    enumerable: true,
    get: function() {
        return ProductsController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _classtransformer = require("class-transformer");
const _productsservice = require("./products.service");
const _productcollectorservice = require("./product-collector.service");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _adminauthservice = require("../admin-auth/admin-auth.service");
const _requirepermissiondecorator = require("../admin-auth/require-permission.decorator");
const _translationservice = require("./translation.service");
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
let CreateProductDto = class CreateProductDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateProductDto.prototype, "categoryId", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateProductDto.prototype, "nameEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateProductDto.prototype, "nameZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateProductDto.prototype, "nameAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateProductDto.prototype, "descriptionEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateProductDto.prototype, "descriptionZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateProductDto.prototype, "descriptionAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], CreateProductDto.prototype, "purchasePriceCny", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], CreateProductDto.prototype, "salePriceAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], CreateProductDto.prototype, "stock", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateProductDto.prototype, "imageUrl", void 0);
_ts_decorate([
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateProductDto.prototype, "isActive", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateProductDto.prototype, "isFeatured", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], CreateProductDto.prototype, "sortOrder", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateProductDto.prototype, "pddUrl", void 0);
let UpdateProductDto = class UpdateProductDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], UpdateProductDto.prototype, "categoryId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateProductDto.prototype, "nameEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateProductDto.prototype, "nameZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateProductDto.prototype, "nameAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateProductDto.prototype, "descriptionEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateProductDto.prototype, "descriptionZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateProductDto.prototype, "descriptionAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], UpdateProductDto.prototype, "purchasePriceCny", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], UpdateProductDto.prototype, "salePriceAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], UpdateProductDto.prototype, "discountPercent", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], UpdateProductDto.prototype, "stock", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateProductDto.prototype, "imageUrl", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdateProductDto.prototype, "isActive", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdateProductDto.prototype, "isFeatured", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], UpdateProductDto.prototype, "sortOrder", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateProductDto.prototype, "pddUrl", void 0);
let BatchImportItemDto = class BatchImportItemDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "categoryId", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "nameEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "nameZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "nameAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "descriptionEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "descriptionZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "descriptionAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], BatchImportItemDto.prototype, "purchasePriceCny", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], BatchImportItemDto.prototype, "salePriceAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], BatchImportItemDto.prototype, "stock", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "imageUrl", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], BatchImportItemDto.prototype, "pddUrl", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], BatchImportItemDto.prototype, "isActive", void 0);
let BatchImportDto = class BatchImportDto {
};
_ts_decorate([
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>BatchImportItemDto),
    _ts_metadata("design:type", Array)
], BatchImportDto.prototype, "items", void 0);
let RecalculatePricesDto = class RecalculatePricesDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RecalculatePricesDto.prototype, "categoryId", void 0);
let BatchToggleProductsDto = class BatchToggleProductsDto {
};
_ts_decorate([
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], BatchToggleProductsDto.prototype, "ids", void 0);
_ts_decorate([
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], BatchToggleProductsDto.prototype, "isActive", void 0);
let ReorderProductItemDto = class ReorderProductItemDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], ReorderProductItemDto.prototype, "id", void 0);
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], ReorderProductItemDto.prototype, "sortOrder", void 0);
let ReorderProductsDto = class ReorderProductsDto {
};
_ts_decorate([
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>ReorderProductItemDto),
    _ts_metadata("design:type", Array)
], ReorderProductsDto.prototype, "items", void 0);
let ProductsController = class ProductsController {
    async findList(adminToken, page, pageSize, categoryId, search, isFeatured, minPrice, maxPrice, stockMin, isActive) {
        const params = {
            page: page ? parseInt(page, 10) : undefined,
            pageSize: pageSize ? parseInt(pageSize, 10) : undefined,
            categoryId,
            search,
            isFeatured: isFeatured !== undefined ? isFeatured === 'true' : undefined,
            minPrice: minPrice !== undefined ? Number(minPrice) : undefined,
            maxPrice: maxPrice !== undefined ? Number(maxPrice) : undefined,
            stockMin: stockMin !== undefined ? parseInt(stockMin, 10) : undefined,
            isActive: isActive !== undefined ? isActive === 'true' : undefined
        };
        // 兼容旧后台包：带有效管理员 token 时返回采购价等内部字段；
        // 匿名/普通用户始终只拿公开字段。
        if (adminToken) {
            const adminId = this.adminAuthService.verifyToken(adminToken);
            if (adminId) {
                const result = await this.adminAuthService.getAdminWithPermissions(adminId);
                if (result?.admin.isActive && result.role.isActive && this.adminAuthService.hasPermission(result.permissions, 'products:manage')) {
                    return this.productsService.findList(params, true);
                }
            }
        }
        return this.productsService.findPublicList(params);
    }
    async findOne(id, adminToken) {
        if (adminToken) {
            const adminId = this.adminAuthService.verifyToken(adminToken);
            if (adminId) {
                const result = await this.adminAuthService.getAdminWithPermissions(adminId);
                if (result?.admin.isActive && result.role.isActive && this.adminAuthService.hasPermission(result.permissions, 'products:manage')) {
                    return this.productsService.findOne(id, true);
                }
            }
        }
        return this.productsService.findPublicOne(id);
    }
    // 后台商品列表：包含采购价、货源链接等内部字段，必须带管理员 token
    async adminFindList(page, pageSize, categoryId, search, isFeatured, minPrice, maxPrice, stockMin, isActive) {
        return this.productsService.findList({
            page: page ? parseInt(page, 10) : undefined,
            pageSize: pageSize ? parseInt(pageSize, 10) : undefined,
            categoryId,
            search,
            isFeatured: isFeatured !== undefined ? isFeatured === 'true' : undefined,
            minPrice: minPrice !== undefined ? Number(minPrice) : undefined,
            maxPrice: maxPrice !== undefined ? Number(maxPrice) : undefined,
            stockMin: stockMin !== undefined ? parseInt(stockMin, 10) : undefined,
            isActive: isActive !== undefined ? isActive === 'true' : undefined
        }, true);
    }
    async adminFindOne(id) {
        return this.productsService.findOne(id, true);
    }
    async create(dto) {
        return this.productsService.create(dto);
    }
    async update(id, dto) {
        return this.productsService.update(id, dto);
    }
    // 首页精选整体排序：按给定位次一次性写回（后台拖动/上下移动商品时使用）
    async reorder(dto) {
        return this.productsService.reorder(dto.items);
    }
    async batchImport(dto) {
        if (dto.items.length === 0) {
            throw new _common.BadRequestException('导入产品列表不能为空');
        }
        if (dto.items.length > 20) {
            throw new _common.BadRequestException('一次最多导入 20 个产品');
        }
        return this.productsService.batchImport(dto.items);
    }
    async recalculatePrices(dto) {
        const updatedCount = await this.productsService.recalculatePrices(dto.categoryId);
        return {
            updatedCount
        };
    }
    async batchToggle(dto) {
        const updatedCount = await this.productsService.batchToggle(dto.ids, dto.isActive);
        return {
            updatedCount
        };
    }
    async collectByKeyword(body) {
        return this.collectorService.collectByKeyword(body?.keyword, body?.limit, body?.source);
    }
    async scrape(body) {
        const items = [];
        const failedUrls = [];
        const urls = (body.urls || []).slice(0, 10);
        for (const url of urls){
            try {
                const nameEn = 'Imported Product';
                const nameZh = this.extractDomainHint(url) + '商品';
                const descEn = this.translationService.translateDescription(nameZh, nameZh);
                const item = {
                    nameZh,
                    nameEn: this.translationService.translateName(nameZh),
                    descriptionZh: `${nameZh}，优质材料，舒适体验。`,
                    descriptionEn: descEn,
                    priceCny: undefined,
                    imageUrl: '',
                    detailImages: [],
                    sourceUrl: url
                };
                items.push(item);
            } catch (e) {
                failedUrls.push({
                    url,
                    error: e instanceof Error ? e.message : 'Unknown error'
                });
            }
        }
        return {
            items,
            failedUrls,
            warning: '平台反爬限制，链接内容未能自动解析。请切换到「手动粘贴」模式，手动输入商品名称和图片链接。'
        };
    }
    manualParse(body) {
        const items = [];
        const errors = [];
        const content = body.content || '';
        const lines = content.split(/\r?\n/).filter((l)=>l.trim().length > 0);
        for(let i = 0; i < lines.length; i++){
            const line = lines[i].trim();
            if (!line) continue;
            try {
                const parts = line.split(/[\t,，|；;]/).map((p)=>p.trim());
                const nameZh = parts[0] || '';
                const imagePart = parts[1] || '';
                const priceStr = parts[2] || '';
                if (!nameZh) {
                    errors.push(`第 ${i + 1} 行: 缺少商品名称`);
                    continue;
                }
                const allImages = imagePart.split('|').map((u)=>u.trim()).filter((u)=>u.length > 0 && /^https?:\/\//i.test(u));
                const imageUrl = allImages[0] || '';
                const detailImages = allImages.slice(1);
                const priceCny = priceStr ? Number(priceStr) : undefined;
                const nameEn = this.translationService.translateName(nameZh);
                const descZh = `${nameZh}，优质材料，舒适耐用，适合日常使用。`;
                const descEn = this.translationService.translateDescription(descZh, nameZh);
                items.push({
                    nameZh,
                    nameEn,
                    descriptionZh: descZh,
                    descriptionEn: descEn,
                    priceCny: Number.isFinite(priceCny) && priceCny > 0 ? priceCny : undefined,
                    imageUrl,
                    detailImages
                });
            } catch (e) {
                errors.push(`第 ${i + 1} 行: 解析失败`);
            }
        }
        return {
            items,
            errors
        };
    }
    translate(body) {
        const nameEn = this.translationService.translateName(body.nameZh);
        const descriptionEn = this.translationService.translateDescription(body.descriptionZh || '', body.nameZh);
        return {
            nameEn,
            descriptionEn
        };
    }
    batchTranslate(body) {
        const items = (body.items || []).map((item)=>{
            const nameEn = this.translationService.translateName(item.nameZh);
            const descriptionEn = this.translationService.translateDescription(item.descriptionZh || '', item.nameZh);
            return {
                nameEn,
                descriptionEn
            };
        });
        return {
            items
        };
    }
    async remove(id) {
        await this.productsService.remove(id);
        return {
            success: true
        };
    }
    // ---- Discounts ----
    async setDiscount(id, dto) {
        if (dto.discountPercent === undefined) {
            throw new _common.BadRequestException('discountPercent 必填');
        }
        return this.productsService.setDiscount(id, dto.discountPercent);
    }
    async bulkDiscount(dto) {
        if (dto.discountPercent === undefined) {
            throw new _common.BadRequestException('discountPercent 必填');
        }
        return this.productsService.bulkDiscount(dto.discountPercent, dto.ids).then((r)=>({
                success: true,
                updated: r.updated
            }));
    }
    extractDomainHint(url) {
        try {
            const u = new URL(url);
            if (u.hostname.includes('pinduoduo') || u.hostname.includes('yangkeduo')) return '拼多多';
            if (u.hostname.includes('taobao') || u.hostname.includes('tmall')) return '淘宝';
            if (u.hostname.includes('jd.com') || u.hostname.includes('jd')) return '京东';
            if (u.hostname.includes('1688')) return '1688';
            return '电商';
        } catch  {
            return '电商';
        }
    }
    constructor(productsService, translationService, collectorService, adminAuthService){
        this.productsService = productsService;
        this.translationService = translationService;
        this.collectorService = collectorService;
        this.adminAuthService = adminAuthService;
    }
};
_ts_decorate([
    (0, _common.Get)('products'),
    _ts_param(0, (0, _common.Headers)('x-admin-auth')),
    _ts_param(1, (0, _common.Query)('page')),
    _ts_param(2, (0, _common.Query)('pageSize')),
    _ts_param(3, (0, _common.Query)('categoryId')),
    _ts_param(4, (0, _common.Query)('search')),
    _ts_param(5, (0, _common.Query)('isFeatured')),
    _ts_param(6, (0, _common.Query)('minPrice')),
    _ts_param(7, (0, _common.Query)('maxPrice')),
    _ts_param(8, (0, _common.Query)('stockMin')),
    _ts_param(9, (0, _common.Query)('isActive')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "findList", null);
_ts_decorate([
    (0, _common.Get)('products/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Headers)('x-admin-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Get)('admin/products'),
    _ts_param(0, (0, _common.Query)('page')),
    _ts_param(1, (0, _common.Query)('pageSize')),
    _ts_param(2, (0, _common.Query)('categoryId')),
    _ts_param(3, (0, _common.Query)('search')),
    _ts_param(4, (0, _common.Query)('isFeatured')),
    _ts_param(5, (0, _common.Query)('minPrice')),
    _ts_param(6, (0, _common.Query)('maxPrice')),
    _ts_param(7, (0, _common.Query)('stockMin')),
    _ts_param(8, (0, _common.Query)('isActive')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "adminFindList", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Get)('admin/products/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "adminFindOne", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof CreateProductDto === "undefined" ? Object : CreateProductDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "create", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Patch)('admin/products/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof UpdateProductDto === "undefined" ? Object : UpdateProductDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "update", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/reorder'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof ReorderProductsDto === "undefined" ? Object : ReorderProductsDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "reorder", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/batch-import'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof BatchImportDto === "undefined" ? Object : BatchImportDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "batchImport", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/recalculate-prices'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof RecalculatePricesDto === "undefined" ? Object : RecalculatePricesDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "recalculatePrices", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/batch-toggle'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof BatchToggleProductsDto === "undefined" ? Object : BatchToggleProductsDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "batchToggle", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/collect'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "collectByKeyword", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/scrape'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof ScrapingRequest === "undefined" ? Object : ScrapingRequest
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "scrape", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/manual-parse'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof ManualParseRequest === "undefined" ? Object : ManualParseRequest
    ]),
    _ts_metadata("design:returntype", typeof ManualParseResponse === "undefined" ? Object : ManualParseResponse)
], ProductsController.prototype, "manualParse", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/translate'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof TranslateProductRequest === "undefined" ? Object : TranslateProductRequest
    ]),
    _ts_metadata("design:returntype", typeof TranslateProductResponse === "undefined" ? Object : TranslateProductResponse)
], ProductsController.prototype, "translate", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/batch-translate'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof BatchTranslateRequest === "undefined" ? Object : BatchTranslateRequest
    ]),
    _ts_metadata("design:returntype", typeof BatchTranslateResponse === "undefined" ? Object : BatchTranslateResponse)
], ProductsController.prototype, "batchTranslate", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Delete)('admin/products/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "remove", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Patch)('admin/products/:id/discount'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "setDiscount", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('admin/products/discount-bulk'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ProductsController.prototype, "bulkDiscount", null);
ProductsController = _ts_decorate([
    (0, _common.Controller)('api'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _productsservice.ProductsService === "undefined" ? Object : _productsservice.ProductsService,
        typeof _translationservice.TranslationService === "undefined" ? Object : _translationservice.TranslationService,
        typeof _productcollectorservice.ProductCollectorService === "undefined" ? Object : _productcollectorservice.ProductCollectorService,
        typeof _adminauthservice.AdminAuthService === "undefined" ? Object : _adminauthservice.AdminAuthService
    ])
], ProductsController);

//# sourceMappingURL=products.controller.js.map