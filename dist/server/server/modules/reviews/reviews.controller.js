"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReviewsController", {
    enumerable: true,
    get: function() {
        return ReviewsController;
    }
});
const _common = require("@nestjs/common");
const _reviewsservice = require("./reviews.service");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _requirepermissiondecorator = require("../admin-auth/require-permission.decorator");
const _reviewsdto = require("./reviews.dto");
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
let ReviewsController = class ReviewsController {
    // ─── 前台公开接口 ───────────────────────────────────────────────
    async findApprovedByProduct(productId, query) {
        return this.reviewsService.findApprovedByProduct(productId, query.page, query.pageSize);
    }
    // ─── 后台管理接口 ───────────────────────────────────────────────
    async findAdminList(query) {
        return this.reviewsService.findAdminList(query);
    }
    async findAdminOne(id) {
        return this.reviewsService.findAdminOne(id);
    }
    async updateStatus(id, dto) {
        return this.reviewsService.updateStatus(id, dto.status);
    }
    async remove(id) {
        await this.reviewsService.remove(id);
    }
    constructor(reviewsService){
        this.reviewsService = reviewsService;
    }
};
_ts_decorate([
    (0, _common.Get)('products/:id/reviews'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _reviewsdto.PublicReviewListDto === "undefined" ? Object : _reviewsdto.PublicReviewListDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ReviewsController.prototype, "findApprovedByProduct", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('reviews:view'),
    (0, _common.Get)('admin/reviews'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _reviewsdto.ReviewListDto === "undefined" ? Object : _reviewsdto.ReviewListDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ReviewsController.prototype, "findAdminList", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('reviews:view'),
    (0, _common.Get)('admin/reviews/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ReviewsController.prototype, "findAdminOne", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('reviews:manage'),
    (0, _common.Patch)('admin/reviews/:id/status'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _reviewsdto.UpdateReviewStatusDto === "undefined" ? Object : _reviewsdto.UpdateReviewStatusDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ReviewsController.prototype, "updateStatus", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('reviews:manage'),
    (0, _common.Delete)('admin/reviews/:id'),
    (0, _common.HttpCode)(_common.HttpStatus.NO_CONTENT),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ReviewsController.prototype, "remove", null);
ReviewsController = _ts_decorate([
    (0, _common.Controller)('api'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _reviewsservice.ReviewsService === "undefined" ? Object : _reviewsservice.ReviewsService
    ])
], ReviewsController);

//# sourceMappingURL=reviews.controller.js.map