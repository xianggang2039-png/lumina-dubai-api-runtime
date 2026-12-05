"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AdminPrelovedController", {
    enumerable: true,
    get: function() {
        return AdminPrelovedController;
    }
});
const _common = require("@nestjs/common");
const _prelovedservice = require("./preloved.service");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _requirepermissiondecorator = require("../admin-auth/require-permission.decorator");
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
let AdminPrelovedController = class AdminPrelovedController {
    async list() {
        return this.service.adminList();
    }
    // ── 卖家 ──
    async createSeller(dto) {
        return this.service.createSeller(dto);
    }
    async updateSeller(id, dto) {
        return this.service.updateSeller(id, dto);
    }
    async deleteSeller(id) {
        await this.service.deleteSeller(id);
        return {
            success: true
        };
    }
    /** 根据卖家与她的单品，一键生成三语简介 */ async aiBio(id) {
        return this.service.generateSellerBio(id);
    }
    // ── 单品 ──
    async createItem(dto) {
        return this.service.createItem(dto);
    }
    async updateItem(id, dto) {
        return this.service.updateItem(id, dto);
    }
    /** 未保存草稿也能生成描述（只依据表单已填字段，不编造） */ async descPreview(dto) {
        return this.service.generateItemDescDraft(dto);
    }
    /** 单品三语描述：只依据真实字段生成，不编造材质/颜色/品牌 */ async aiDesc(id) {
        return this.service.generateItemDesc(id);
    }
    async deleteItem(id) {
        await this.service.deleteItem(id);
        return {
            success: true
        };
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "list", null);
_ts_decorate([
    (0, _common.Post)('sellers'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "createSeller", null);
_ts_decorate([
    (0, _common.Patch)('sellers/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "updateSeller", null);
_ts_decorate([
    (0, _common.Delete)('sellers/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "deleteSeller", null);
_ts_decorate([
    (0, _common.Post)('sellers/:id/ai-bio'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "aiBio", null);
_ts_decorate([
    (0, _common.Post)('items'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "createItem", null);
_ts_decorate([
    (0, _common.Patch)('items/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "updateItem", null);
_ts_decorate([
    (0, _common.Post)('items/desc-preview'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "descPreview", null);
_ts_decorate([
    (0, _common.Post)('items/:id/ai-desc'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "aiDesc", null);
_ts_decorate([
    (0, _common.Delete)('items/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminPrelovedController.prototype, "deleteItem", null);
AdminPrelovedController = _ts_decorate([
    (0, _common.Controller)('api/admin/preloved'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _prelovedservice.PrelovedService === "undefined" ? Object : _prelovedservice.PrelovedService
    ])
], AdminPrelovedController);

//# sourceMappingURL=admin-preloved.controller.js.map