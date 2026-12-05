"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MembershipController", {
    enumerable: true,
    get: function() {
        return MembershipController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _membershipservice = require("./membership.service");
const _authservice = require("../auth/auth.service");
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
let UpdateLevelDto = class UpdateLevelDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateLevelDto.prototype, "name", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateLevelDto.prototype, "nameZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateLevelDto.prototype, "nameAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], UpdateLevelDto.prototype, "minSpendAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], UpdateLevelDto.prototype, "discountPercent", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateLevelDto.prototype, "badgeColor", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateLevelDto.prototype, "descriptionEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateLevelDto.prototype, "descriptionZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateLevelDto.prototype, "descriptionAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdateLevelDto.prototype, "isActive", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], UpdateLevelDto.prototype, "sortOrder", void 0);
let UpdateLevelBody = class UpdateLevelBody {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], UpdateLevelBody.prototype, "name", void 0);
let MembershipController = class MembershipController {
    // ---- Customer ----
    async myMembership(req) {
        const customerId = this.resolveCustomer(req);
        return this.membershipService.getMembership(customerId);
    }
    async myCoupons(req) {
        const customerId = this.resolveCustomer(req);
        return this.membershipService.getMyCoupons(customerId);
    }
    // ---- Admin ----
    async listCustomers(page, pageSize, search) {
        return this.membershipService.listCustomers({
            page: page ? parseInt(page, 10) : undefined,
            pageSize: pageSize ? parseInt(pageSize, 10) : undefined,
            search
        });
    }
    async getCustomerDetail(id) {
        return this.membershipService.getCustomerDetail(id);
    }
    async deleteCustomer(id) {
        await this.membershipService.deleteCustomer(id);
        return {
            success: true
        };
    }
    async updateCustomer(id, dto) {
        return this.membershipService.updateCustomer(id, dto);
    }
    async resetCustomerPassword(id, dto) {
        return this.authService.adminResetCustomerPassword(id, dto.password);
    }
    async listLevels() {
        return this.membershipService.listLevels();
    }
    async updateLevel(id, dto) {
        return this.membershipService.updateLevel(id, dto);
    }
    resolveCustomer(req) {
        const authHeader = req.headers['x-customer-auth'];
        if (!authHeader) {
            throw new _common.UnauthorizedException('未登录');
        }
        const customerId = this.authService.verifyToken(authHeader);
        if (!customerId) {
            throw new _common.UnauthorizedException('登录已失效');
        }
        return customerId;
    }
    constructor(membershipService, authService){
        this.membershipService = membershipService;
        this.authService = authService;
    }
};
_ts_decorate([
    (0, _common.Get)('me/membership'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "myMembership", null);
_ts_decorate([
    (0, _common.Get)('me/coupons'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "myCoupons", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('customers:view'),
    (0, _common.Get)('admin/members'),
    _ts_param(0, (0, _common.Query)('page')),
    _ts_param(1, (0, _common.Query)('pageSize')),
    _ts_param(2, (0, _common.Query)('search')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "listCustomers", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('customers:view'),
    (0, _common.Get)('admin/members/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "getCustomerDetail", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('customers:manage'),
    (0, _common.Delete)('admin/members/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "deleteCustomer", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('customers:manage'),
    (0, _common.Put)('admin/members/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "updateCustomer", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('customers:manage'),
    (0, _common.Post)('admin/members/:id/reset-password'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "resetCustomerPassword", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('customers:view'),
    (0, _common.Get)('admin/member-levels'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "listLevels", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('customers:manage'),
    (0, _common.Put)('admin/member-levels/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof UpdateLevelBody === "undefined" ? Object : UpdateLevelBody
    ]),
    _ts_metadata("design:returntype", Promise)
], MembershipController.prototype, "updateLevel", null);
MembershipController = _ts_decorate([
    (0, _common.Controller)('api'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _membershipservice.MembershipService === "undefined" ? Object : _membershipservice.MembershipService,
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService
    ])
], MembershipController);

//# sourceMappingURL=membership.controller.js.map