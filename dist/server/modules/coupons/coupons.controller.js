"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CouponsController", {
    enumerable: true,
    get: function() {
        return CouponsController;
    }
});
const _common = require("@nestjs/common");
const _couponsservice = require("./coupons.service");
const _couponsdto = require("./coupons.dto");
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
let CouponsController = class CouponsController {
    async findList(query) {
        return this.couponsService.findList(query);
    }
    async findOne(id) {
        return this.couponsService.findOne(id);
    }
    async create(dto) {
        return this.couponsService.create(dto);
    }
    async update(id, dto) {
        return this.couponsService.update(id, dto);
    }
    async remove(id) {
        return this.couponsService.remove(id);
    }
    async toggle(id, dto) {
        return this.couponsService.toggle(id, dto.isActive);
    }
    async grant(id, body) {
        return this.couponsService.grant(id, body.customerId, body.phone);
    }
    async redeemGrant(grantId) {
        return this.couponsService.redeemGrant(grantId);
    }
    async redeemByCode(body) {
        return this.couponsService.redeemByCode(body.code, body.phone);
    }
    async listGrants(id) {
        return this.couponsService.listGrants(id);
    }
    constructor(couponsService){
        this.couponsService = couponsService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:view'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _couponsdto.CouponListQueryDto === "undefined" ? Object : _couponsdto.CouponListQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "findList", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:view'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:manage'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _couponsdto.CreateCouponDto === "undefined" ? Object : _couponsdto.CreateCouponDto
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(':id'),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _couponsdto.UpdateCouponDto === "undefined" ? Object : _couponsdto.UpdateCouponDto
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "update", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Patch)(':id/toggle'),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _couponsdto.ToggleCouponDto === "undefined" ? Object : _couponsdto.ToggleCouponDto
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "toggle", null);
_ts_decorate([
    (0, _common.Post)(':id/grant'),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:manage'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "grant", null);
_ts_decorate([
    (0, _common.Post)('grants/:grantId/redeem'),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:manage'),
    _ts_param(0, (0, _common.Param)('grantId')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "redeemGrant", null);
_ts_decorate([
    (0, _common.Post)('redeem'),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:manage'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "redeemByCode", null);
_ts_decorate([
    (0, _common.Get)(':id/grants'),
    (0, _requirepermissiondecorator.RequirePermission)('coupons:view'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], CouponsController.prototype, "listGrants", null);
CouponsController = _ts_decorate([
    (0, _common.Controller)('api/admin/coupons'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _couponsservice.CouponsService === "undefined" ? Object : _couponsservice.CouponsService
    ])
], CouponsController);

//# sourceMappingURL=coupons.controller.js.map