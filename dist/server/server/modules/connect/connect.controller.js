"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConnectController", {
    enumerable: true,
    get: function() {
        return ConnectController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _connectservice = require("./connect.service");
const _authservice = require("../auth/auth.service");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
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
let ProfileDto = class ProfileDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(2),
    _ts_metadata("design:type", String)
], ProfileDto.prototype, "alias", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ProfileDto.prototype, "countryCode", void 0);
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'normal',
        'kink'
    ]),
    _ts_metadata("design:type", String)
], ProfileDto.prototype, "community", void 0);
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'female',
        'male',
        'other',
        'secret'
    ]),
    _ts_metadata("design:type", String)
], ProfileDto.prototype, "gender", void 0);
_ts_decorate([
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1900),
    (0, _classvalidator.Max)(2100),
    _ts_metadata("design:type", Number)
], ProfileDto.prototype, "birthYear", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ProfileDto.prototype, "bio", void 0);
_ts_decorate([
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ProfileDto.prototype, "adultConfirmed", void 0);
let MessageDto = class MessageDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    _ts_metadata("design:type", String)
], MessageDto.prototype, "body", void 0);
let SsoExchangeDto = class SsoExchangeDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], SsoExchangeDto.prototype, "token", void 0);
let ReportDto = class ReportDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ReportDto.prototype, "targetProfileId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ReportDto.prototype, "messageId", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ReportDto.prototype, "reason", void 0);
let AdminMembershipDto = class AdminMembershipDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMembershipDto.prototype, "customerId", void 0);
_ts_decorate([
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(3650),
    _ts_metadata("design:type", Number)
], AdminMembershipDto.prototype, "days", void 0);
let ConnectController = class ConnectController {
    customerId(req) {
        const token = req.headers['x-customer-auth'];
        if (!token) throw new _common.UnauthorizedException('请先登录');
        const id = this.authService.verifyToken(token);
        if (!id) throw new _common.UnauthorizedException('登录已失效');
        return id;
    }
    // 主站按钮调用：拿一次性跳转链接
    async sso(req) {
        const customerId = this.customerId(req);
        return this.service.createSsoToken(customerId);
    }
    // 子站用一次性 token 换回登录态
    async exchange(dto) {
        const customerId = await this.service.exchangeSsoToken(dto.token);
        const customer = await this.authService.getCustomerById(customerId);
        if (!customer) throw new _common.NotFoundException('用户不存在');
        return {
            token: this.authService.issueToken(customerId),
            customer: {
                id: customer.id,
                fullName: customer.fullName
            }
        };
    }
    async bootstrap(req) {
        return this.service.bootstrap(this.customerId(req));
    }
    async saveProfile(req, dto) {
        return this.service.upsertProfile(this.customerId(req), dto);
    }
    async rooms(country, community) {
        return this.service.listRooms(country, community);
    }
    async roomMessages(req, id, after) {
        return this.service.roomMessages(this.customerId(req), id, after);
    }
    async sendRoomMessage(req, id, dto) {
        return this.service.sendRoomMessage(this.customerId(req), id, dto.body);
    }
    async people(req) {
        return this.service.listPeople(this.customerId(req));
    }
    async threads(req) {
        return this.service.listThreads(this.customerId(req));
    }
    async openThread(req, profileId) {
        return this.service.openThread(this.customerId(req), profileId);
    }
    async threadMessages(req, id) {
        return this.service.threadMessages(this.customerId(req), id);
    }
    async sendThreadMessage(req, id, dto) {
        return this.service.sendThreadMessage(this.customerId(req), id, dto.body);
    }
    async report(req, dto) {
        return this.service.report(this.customerId(req), dto);
    }
    // ── 后台：举报与会员管理 ─────────────────────────────────────────────
    async adminReports() {
        return this.service.adminReports();
    }
    async adminStats() {
        return this.service.adminStats();
    }
    async adminMembership(dto) {
        return this.service.adminSetMembership(dto.customerId, dto.days);
    }
    constructor(service, authService){
        this.service = service;
        this.authService = authService;
    }
};
_ts_decorate([
    (0, _common.Post)('sso'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "sso", null);
_ts_decorate([
    (0, _common.Post)('sso/exchange'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof SsoExchangeDto === "undefined" ? Object : SsoExchangeDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "exchange", null);
_ts_decorate([
    (0, _common.Get)('bootstrap'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "bootstrap", null);
_ts_decorate([
    (0, _common.Post)('profile'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof ProfileDto === "undefined" ? Object : ProfileDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "saveProfile", null);
_ts_decorate([
    (0, _common.Get)('rooms'),
    _ts_param(0, (0, _common.Query)('country')),
    _ts_param(1, (0, _common.Query)('community')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "rooms", null);
_ts_decorate([
    (0, _common.Get)('rooms/:id/messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Query)('after')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "roomMessages", null);
_ts_decorate([
    (0, _common.Post)('rooms/:id/messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof MessageDto === "undefined" ? Object : MessageDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "sendRoomMessage", null);
_ts_decorate([
    (0, _common.Get)('people'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "people", null);
_ts_decorate([
    (0, _common.Get)('threads'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "threads", null);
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
], ConnectController.prototype, "openThread", null);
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
], ConnectController.prototype, "threadMessages", null);
_ts_decorate([
    (0, _common.Post)('threads/:id/messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof MessageDto === "undefined" ? Object : MessageDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "sendThreadMessage", null);
_ts_decorate([
    (0, _common.Post)('report'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof ReportDto === "undefined" ? Object : ReportDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "report", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _common.Get)('admin/reports'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "adminReports", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _common.Get)('admin/stats'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "adminStats", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _common.Post)('admin/membership'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AdminMembershipDto === "undefined" ? Object : AdminMembershipDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ConnectController.prototype, "adminMembership", null);
ConnectController = _ts_decorate([
    (0, _common.Controller)('api/connect'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _connectservice.ConnectService === "undefined" ? Object : _connectservice.ConnectService,
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService
    ])
], ConnectController);

//# sourceMappingURL=connect.controller.js.map