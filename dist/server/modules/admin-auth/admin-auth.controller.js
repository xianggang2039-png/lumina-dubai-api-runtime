"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AdminAuthController", {
    enumerable: true,
    get: function() {
        return AdminAuthController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _adminauthservice = require("./admin-auth.service");
const _adminauthguard = require("./admin-auth.guard");
const _requirepermissiondecorator = require("./require-permission.decorator");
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
let AdminLoginDto = class AdminLoginDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], AdminLoginDto.prototype, "username", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], AdminLoginDto.prototype, "password", void 0);
let CreateAdminDto = class CreateAdminDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateAdminDto.prototype, "username", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateAdminDto.prototype, "email", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(6),
    _ts_metadata("design:type", String)
], CreateAdminDto.prototype, "password", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateAdminDto.prototype, "fullName", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateAdminDto.prototype, "roleId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateAdminDto.prototype, "isActive", void 0);
let UpdateAdminDto = class UpdateAdminDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAdminDto.prototype, "email", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(6),
    _ts_metadata("design:type", String)
], UpdateAdminDto.prototype, "password", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAdminDto.prototype, "fullName", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAdminDto.prototype, "roleId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdateAdminDto.prototype, "isActive", void 0);
let AdminAuthController = class AdminAuthController {
    async login(dto) {
        return this.adminAuthService.login(dto);
    }
    async me(req) {
        const ctx = req.adminContext;
        if (!ctx) {
            throw new _common.UnauthorizedException('未登录');
        }
        return ctx;
    }
    async listStaff(page, pageSize, search) {
        return this.adminAuthService.listAdmins(page ? parseInt(page, 10) : 1, pageSize ? parseInt(pageSize, 10) : 10, search);
    }
    async createStaff(dto) {
        return this.adminAuthService.createAdmin(dto);
    }
    async updateStaff(id, dto) {
        return this.adminAuthService.updateAdmin(id, dto);
    }
    async listRoles() {
        return this.adminAuthService.listRoles();
    }
    constructor(adminAuthService){
        this.adminAuthService = adminAuthService;
    }
};
_ts_decorate([
    (0, _common.Post)('login'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AdminLoginDto === "undefined" ? Object : AdminLoginDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminAuthController.prototype, "login", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _common.Get)('me'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminAuthController.prototype, "me", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('staff:manage'),
    (0, _common.Get)('staff'),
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
], AdminAuthController.prototype, "listStaff", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('staff:manage'),
    (0, _common.Post)('staff'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof CreateAdminDto === "undefined" ? Object : CreateAdminDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminAuthController.prototype, "createStaff", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('staff:manage'),
    (0, _common.Patch)('staff/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof UpdateAdminDto === "undefined" ? Object : UpdateAdminDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminAuthController.prototype, "updateStaff", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _common.Get)('roles'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AdminAuthController.prototype, "listRoles", null);
AdminAuthController = _ts_decorate([
    (0, _common.Controller)('api/admin-auth'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _adminauthservice.AdminAuthService === "undefined" ? Object : _adminauthservice.AdminAuthService
    ])
], AdminAuthController);

//# sourceMappingURL=admin-auth.controller.js.map