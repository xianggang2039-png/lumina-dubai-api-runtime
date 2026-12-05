"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AdminAuthGuard", {
    enumerable: true,
    get: function() {
        return AdminAuthGuard;
    }
});
const _common = require("@nestjs/common");
const _core = require("@nestjs/core");
const _adminauthservice = require("./admin-auth.service");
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
let AdminAuthGuard = class AdminAuthGuard {
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        const token = req.headers['x-admin-auth'];
        if (!token) {
            throw new _common.UnauthorizedException('未登录');
        }
        const adminId = this.adminAuthService.verifyToken(token);
        if (!adminId) {
            throw new _common.UnauthorizedException('登录已失效');
        }
        const result = await this.adminAuthService.getAdminWithPermissions(adminId);
        if (!result) {
            throw new _common.UnauthorizedException('管理员不存在');
        }
        if (!result.admin.isActive) {
            throw new _common.UnauthorizedException('账号已被禁用');
        }
        if (!result.role.isActive) {
            throw new _common.ForbiddenException('角色已失效');
        }
        const requiredPermissions = this.reflector.getAllAndOverride(_requirepermissiondecorator.REQUIRE_PERMISSION_KEY, [
            context.getHandler(),
            context.getClass()
        ]);
        if (requiredPermissions && requiredPermissions.length > 0) {
            const hasAll = requiredPermissions.every((perm)=>this.adminAuthService.hasPermission(result.permissions, perm));
            if (!hasAll) {
                throw new _common.ForbiddenException('没有操作权限');
            }
        }
        req.adminContext = {
            admin: result.admin,
            permissions: result.permissions
        };
        // Set userContext so DB middleware switches to authenticated role
        // This enables RLS write access for admin operations
        const reqWithCtx = req;
        if (!reqWithCtx.userContext) {
            reqWithCtx.userContext = {};
        }
        reqWithCtx.userContext.userId = result.admin.id;
        return true;
    }
    constructor(adminAuthService, reflector){
        this.adminAuthService = adminAuthService;
        this.reflector = reflector;
    }
};
AdminAuthGuard = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _adminauthservice.AdminAuthService === "undefined" ? Object : _adminauthservice.AdminAuthService,
        typeof _core.Reflector === "undefined" ? Object : _core.Reflector
    ])
], AdminAuthGuard);

//# sourceMappingURL=admin-auth.guard.js.map