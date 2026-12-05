"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthController", {
    enumerable: true,
    get: function() {
        return AuthController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _authservice = require("./auth.service");
const _adminauthservice = require("../admin-auth/admin-auth.service");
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
let RegisterDto = class RegisterDto {
};
_ts_decorate([
    (0, _classvalidator.ValidateIf)((o)=>typeof o.email === 'string' && o.email.trim().length > 0),
    (0, _classvalidator.IsEmail)(),
    _ts_metadata("design:type", String)
], RegisterDto.prototype, "email", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterDto.prototype, "phone", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(6),
    _ts_metadata("design:type", String)
], RegisterDto.prototype, "password", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterDto.prototype, "fullName", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterDto.prototype, "countryCode", void 0);
let LoginDto = class LoginDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
let UnifiedLoginDto = class UnifiedLoginDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", String)
], UnifiedLoginDto.prototype, "identifier", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UnifiedLoginDto.prototype, "password", void 0);
let ForgotPasswordDto = class ForgotPasswordDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ForgotPasswordDto.prototype, "identifier", void 0);
let ResetPasswordDto = class ResetPasswordDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ResetPasswordDto.prototype, "token", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(6),
    _ts_metadata("design:type", String)
], ResetPasswordDto.prototype, "password", void 0);
let AuthController = class AuthController {
    async register(dto) {
        return this.authService.register(dto);
    }
    async login(dto) {
        return this.authService.login(dto);
    }
    async unifiedLogin(dto) {
        const identifier = dto.identifier.trim();
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
        if (isEmail) {
            try {
                const result = await this.authService.login({
                    email: identifier,
                    password: dto.password
                });
                return {
                    userType: 'customer',
                    customer: result.customer,
                    token: result.token
                };
            } catch (e) {
                // 账号被后台停用属于业务拦截，不能吞掉后伪装成“账号或密码错误”
                if (this.isDisabledAccountError(e)) throw e;
            // fall through to admin check
            }
        } else {
            // 手机号登录：先试客户（手机号），再试管理员用户名
            try {
                const result = await this.authService.login({
                    email: identifier,
                    password: dto.password
                });
                return {
                    userType: 'customer',
                    customer: result.customer,
                    token: result.token
                };
            } catch (e) {
                if (this.isDisabledAccountError(e)) throw e;
            // fall through to admin check
            }
        }
        try {
            const result = await this.adminAuthService.login({
                username: identifier,
                password: dto.password
            });
            return {
                userType: 'admin',
                admin: result.admin,
                token: result.token,
                permissions: result.permissions
            };
        } catch  {
            // if not email, also try customer login by email (in case user typed username that looks like email)
            if (!isEmail) {
                throw new _common.UnauthorizedException('账号或密码错误');
            }
        }
        throw new _common.UnauthorizedException('邮箱或密码错误');
    }
    /** 识别“账号已被停用”这一业务错误，避免被统一登录的兜底逻辑吞掉 */ isDisabledAccountError(e) {
        const msg = String(e?.message || e?.response?.message || '');
        return msg.includes('已被停用');
    }
    async forgotPassword(dto) {
        return this.authService.forgotPassword(dto.identifier);
    }
    async resetPassword(dto) {
        return this.authService.resetPassword(dto.token, dto.password);
    }
    async me(req) {
        const authHeader = req.headers['x-customer-auth'];
        if (!authHeader) {
            throw new _common.UnauthorizedException('未登录');
        }
        const customerId = this.authService.verifyToken(authHeader);
        if (!customerId) {
            throw new _common.UnauthorizedException('登录已失效');
        }
        const customer = await this.authService.getCustomerById(customerId);
        if (!customer) {
            throw new _common.UnauthorizedException('用户不存在');
        }
        return customer;
    }
    constructor(authService, adminAuthService){
        this.authService = authService;
        this.adminAuthService = adminAuthService;
    }
};
_ts_decorate([
    (0, _common.Post)('register'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof RegisterDto === "undefined" ? Object : RegisterDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
_ts_decorate([
    (0, _common.Post)('login'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof LoginDto === "undefined" ? Object : LoginDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
_ts_decorate([
    (0, _common.Post)('unified-login'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof UnifiedLoginDto === "undefined" ? Object : UnifiedLoginDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "unifiedLogin", null);
_ts_decorate([
    (0, _common.Post)('forgot-password'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof ForgotPasswordDto === "undefined" ? Object : ForgotPasswordDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "forgotPassword", null);
_ts_decorate([
    (0, _common.Post)('reset-password'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof ResetPasswordDto === "undefined" ? Object : ResetPasswordDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "resetPassword", null);
_ts_decorate([
    (0, _common.Get)('me'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "me", null);
AuthController = _ts_decorate([
    (0, _common.Controller)('api/auth'),
    _ts_param(1, (0, _common.Inject)((0, _common.forwardRef)(()=>_adminauthservice.AdminAuthService))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService,
        typeof _adminauthservice.AdminAuthService === "undefined" ? Object : _adminauthservice.AdminAuthService
    ])
], AuthController);

//# sourceMappingURL=auth.controller.js.map