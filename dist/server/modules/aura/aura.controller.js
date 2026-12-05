"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuraController", {
    enumerable: true,
    get: function() {
        return AuraController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _authservice = require("../auth/auth.service");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _auraservice = require("./aura.service");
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
let SendMessageDto = class SendMessageDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], SendMessageDto.prototype, "body", void 0);
let PaymentIntentDto = class PaymentIntentDto {
};
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'vip',
        'seller',
        'showcase'
    ]),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "kind", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "tier", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "itemId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "promoCode", void 0);
let ImportProfilesDto = class ImportProfilesDto {
};
_ts_decorate([
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], ImportProfilesDto.prototype, "profiles", void 0);
let AuraController = class AuraController {
    customerId(req) {
        const token = req.headers['x-customer-auth'];
        if (!token) throw new _common.UnauthorizedException('未登录');
        const id = this.authService.verifyToken(token);
        if (!id) throw new _common.UnauthorizedException('登录已失效');
        return id;
    }
    optionalCustomerId(req) {
        const token = req.headers['x-customer-auth'];
        if (!token) return null;
        return this.authService.verifyToken(token);
    }
    async bootstrap(req) {
        return this.aura.bootstrap(this.customerId(req));
    }
    async profiles(req, q, country, city, dynamic, online, verified, vip, saved, sort, page, pageSize) {
        return this.aura.listProfiles(this.optionalCustomerId(req), {
            q,
            country,
            city,
            dynamic,
            online,
            verified,
            vip,
            saved,
            sort,
            page,
            pageSize
        });
    }
    async save(req, id) {
        return this.aura.toggleSave(this.customerId(req), id);
    }
    async block(req, id) {
        return this.aura.toggleBlock(this.customerId(req), id);
    }
    async threads(req) {
        return this.aura.listThreads(this.customerId(req));
    }
    async openThread(req, profileId) {
        return this.aura.openThread(this.customerId(req), profileId);
    }
    async messages(req, id) {
        return this.aura.listMessages(this.customerId(req), id);
    }
    async send(req, id, dto) {
        return this.aura.sendMessage(this.customerId(req), id, dto.body);
    }
    async paymentIntent(req, dto) {
        return this.aura.createPaymentIntent(this.customerId(req), dto);
    }
    async paymentStatus(req, orderId) {
        return this.aura.paymentStatus(this.customerId(req), orderId);
    }
    async showcase() {
        return this.aura.listShowcase();
    }
    async adminProfiles() {
        return this.aura.adminListProfiles();
    }
    async adminImport(dto) {
        return this.aura.adminImportProfiles(dto.profiles);
    }
    async adminDelete(id) {
        return this.aura.adminDeleteProfile(id);
    }
    constructor(aura, authService){
        this.aura = aura;
        this.authService = authService;
    }
};
_ts_decorate([
    (0, _common.Get)('bootstrap'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "bootstrap", null);
_ts_decorate([
    (0, _common.Get)('profiles'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Query)('q')),
    _ts_param(2, (0, _common.Query)('country')),
    _ts_param(3, (0, _common.Query)('city')),
    _ts_param(4, (0, _common.Query)('dynamic')),
    _ts_param(5, (0, _common.Query)('online')),
    _ts_param(6, (0, _common.Query)('verified')),
    _ts_param(7, (0, _common.Query)('vip')),
    _ts_param(8, (0, _common.Query)('saved')),
    _ts_param(9, (0, _common.Query)('sort')),
    _ts_param(10, (0, _common.Query)('page')),
    _ts_param(11, (0, _common.Query)('pageSize')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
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
], AuraController.prototype, "profiles", null);
_ts_decorate([
    (0, _common.Post)('profiles/:id/save'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "save", null);
_ts_decorate([
    (0, _common.Post)('profiles/:id/block'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "block", null);
_ts_decorate([
    (0, _common.Get)('threads'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "threads", null);
_ts_decorate([
    (0, _common.Post)('threads/with/:profileId'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('profileId')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "openThread", null);
_ts_decorate([
    (0, _common.Get)('threads/:id/messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "messages", null);
_ts_decorate([
    (0, _common.Post)('threads/:id/messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof SendMessageDto === "undefined" ? Object : SendMessageDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "send", null);
_ts_decorate([
    (0, _common.Post)('payments/intent'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof PaymentIntentDto === "undefined" ? Object : PaymentIntentDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "paymentIntent", null);
_ts_decorate([
    (0, _common.Get)('payments/status'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Query)('orderId')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "paymentStatus", null);
_ts_decorate([
    (0, _common.Get)('showcase'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "showcase", null);
_ts_decorate([
    (0, _common.Get)('admin/profiles'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminProfiles", null);
_ts_decorate([
    (0, _common.Post)('admin/profiles/import'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof ImportProfilesDto === "undefined" ? Object : ImportProfilesDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminImport", null);
_ts_decorate([
    (0, _common.Delete)('admin/profiles/:id'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminDelete", null);
AuraController = _ts_decorate([
    (0, _common.Controller)('api/aura'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _auraservice.AuraService === "undefined" ? Object : _auraservice.AuraService,
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService
    ])
], AuraController);

//# sourceMappingURL=aura.controller.js.map