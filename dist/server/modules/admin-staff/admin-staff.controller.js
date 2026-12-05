"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AdminStaffController", {
    enumerable: true,
    get: function() {
        return AdminStaffController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _classtransformer = require("class-transformer");
const _adminstaffservice = require("./admin-staff.service");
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
let CreateRoleDto = class CreateRoleDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateRoleDto.prototype, "name", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateRoleDto.prototype, "nameZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateRoleDto.prototype, "nameAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateRoleDto.prototype, "description", void 0);
_ts_decorate([
    (0, _classvalidator.IsArray)(),
    (0, _classtransformer.Type)(()=>String),
    _ts_metadata("design:type", Array)
], CreateRoleDto.prototype, "permissions", void 0);
let UpdateRoleDto = class UpdateRoleDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateRoleDto.prototype, "name", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateRoleDto.prototype, "nameZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateRoleDto.prototype, "nameAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateRoleDto.prototype, "description", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classtransformer.Type)(()=>String),
    _ts_metadata("design:type", Array)
], UpdateRoleDto.prototype, "permissions", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdateRoleDto.prototype, "isActive", void 0);
let CreateAdminDto = class CreateAdminDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateAdminDto.prototype, "username", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsEmail)(),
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
    (0, _classvalidator.IsEmail)(),
    _ts_metadata("design:type", String)
], UpdateAdminDto.prototype, "email", void 0);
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
let ResetPasswordDto = class ResetPasswordDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(6),
    _ts_metadata("design:type", String)
], ResetPasswordDto.prototype, "password", void 0);
let AdminStaffController = class AdminStaffController {
    // ---- Roles ----
    async listRoles() {
        return this.adminStaffService.listRoles();
    }
    async getRole(id) {
        return this.adminStaffService.getRole(id);
    }
    async createRole(dto) {
        return this.adminStaffService.createRole(dto);
    }
    async updateRole(id, dto) {
        return this.adminStaffService.updateRole(id, dto);
    }
    async deleteRole(id) {
        await this.adminStaffService.deleteRole(id);
        return {
            success: true
        };
    }
    // ---- Admins ----
    async listAdmins(page, pageSize, search, roleId, isActive) {
        return this.adminStaffService.listAdmins({
            page: page ? parseInt(page, 10) : undefined,
            pageSize: pageSize ? parseInt(pageSize, 10) : undefined,
            search,
            roleId,
            isActive: isActive !== undefined ? isActive === 'true' : undefined
        });
    }
    async getAdmin(id) {
        return this.adminStaffService.getAdmin(id);
    }
    async createAdmin(dto) {
        return this.adminStaffService.createAdmin(dto);
    }
    async updateAdmin(id, dto) {
        return this.adminStaffService.updateAdmin(id, dto);
    }
    async deleteAdmin(req, id) {
        const currentAdminId = req.adminContext?.admin.id ?? '';
        await this.adminStaffService.deleteAdmin(id, currentAdminId);
        return {
            success: true
        };
    }
    async resetPassword(id, dto) {
        return this.adminStaffService.resetPassword(id, dto.password);
    }
    async toggleActive(id) {
        return this.adminStaffService.toggleActive(id);
    }
    constructor(adminStaffService){
        this.adminStaffService = adminStaffService;
    }
};
_ts_decorate([
    (0, _common.Get)('roles'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:view'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "listRoles", null);
_ts_decorate([
    (0, _common.Get)('roles/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:view'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "getRole", null);
_ts_decorate([
    (0, _common.Post)('roles'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:create'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof CreateRoleDto === "undefined" ? Object : CreateRoleDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "createRole", null);
_ts_decorate([
    (0, _common.Patch)('roles/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:edit'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof UpdateRoleDto === "undefined" ? Object : UpdateRoleDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "updateRole", null);
_ts_decorate([
    (0, _common.Delete)('roles/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:delete'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "deleteRole", null);
_ts_decorate([
    (0, _common.Get)('admins'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:view'),
    _ts_param(0, (0, _common.Query)('page')),
    _ts_param(1, (0, _common.Query)('pageSize')),
    _ts_param(2, (0, _common.Query)('search')),
    _ts_param(3, (0, _common.Query)('roleId')),
    _ts_param(4, (0, _common.Query)('isActive')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "listAdmins", null);
_ts_decorate([
    (0, _common.Get)('admins/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:view'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "getAdmin", null);
_ts_decorate([
    (0, _common.Post)('admins'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:create'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof CreateAdminDto === "undefined" ? Object : CreateAdminDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "createAdmin", null);
_ts_decorate([
    (0, _common.Patch)('admins/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:edit'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof UpdateAdminDto === "undefined" ? Object : UpdateAdminDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "updateAdmin", null);
_ts_decorate([
    (0, _common.Delete)('admins/:id'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:delete'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "deleteAdmin", null);
_ts_decorate([
    (0, _common.Post)('admins/:id/reset-password'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:edit'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof ResetPasswordDto === "undefined" ? Object : ResetPasswordDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "resetPassword", null);
_ts_decorate([
    (0, _common.Post)('admins/:id/toggle-active'),
    (0, _requirepermissiondecorator.RequirePermission)('staff:edit'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminStaffController.prototype, "toggleActive", null);
AdminStaffController = _ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _common.Controller)('api/admin/staff'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _adminstaffservice.AdminStaffService === "undefined" ? Object : _adminstaffservice.AdminStaffService
    ])
], AdminStaffController);

//# sourceMappingURL=admin-staff.controller.js.map