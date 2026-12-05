"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuraCompatController", {
    enumerable: true,
    get: function() {
        return AuraCompatController;
    }
});
const _common = require("@nestjs/common");
const _authservice = require("../auth/auth.service");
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
let AuraCompatController = class AuraCompatController {
    customerId(req) {
        const token = req.headers['x-customer-auth'] || (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
        if (!token) throw new _common.UnauthorizedException('未登录');
        const id = this.authService.verifyToken(token);
        if (!id) throw new _common.UnauthorizedException('登录已失效');
        return id;
    }
    async age18(req) {
        return this.aura.confirmAge18(this.customerId(req));
    }
    async createPayment(req, body) {
        return this.aura.compatCreatePayment(this.customerId(req), body || {});
    }
    async messages(req, peerId) {
        return this.aura.compatMessages(this.customerId(req), peerId || 'm001');
    }
    async send(req, body) {
        const text = String(body?.text || '').trim();
        if (!text) {
            return {
                ok: false,
                error: 'EMPTY_MESSAGE',
                message: 'Message cannot be empty.'
            };
        }
        return this.aura.compatSendMessage(this.customerId(req), String(body?.peerId || 'm001'), text);
    }
    async gift(req, body) {
        return this.aura.sendGift(this.customerId(req), String(body?.peerId || 'm001'), {
            emoji: body?.emoji,
            label: body?.label,
            costCr: body?.costCr
        });
    }
    constructor(aura, authService){
        this.aura = aura;
        this.authService = authService;
    }
};
_ts_decorate([
    (0, _common.Post)('auth/age18'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraCompatController.prototype, "age18", null);
_ts_decorate([
    (0, _common.Post)('create-payment'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraCompatController.prototype, "createPayment", null);
_ts_decorate([
    (0, _common.Get)('messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Query)('peerId')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraCompatController.prototype, "messages", null);
_ts_decorate([
    (0, _common.Post)('messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraCompatController.prototype, "send", null);
_ts_decorate([
    (0, _common.Post)('messages/gift'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraCompatController.prototype, "gift", null);
AuraCompatController = _ts_decorate([
    (0, _common.Controller)('api'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _auraservice.AuraService === "undefined" ? Object : _auraservice.AuraService,
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService
    ])
], AuraCompatController);

//# sourceMappingURL=aura-compat.controller.js.map