"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OtpController", {
    enumerable: true,
    get: function() {
        return OtpController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _otpservice = require("./otp.service");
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
let RequestOtpDto = class RequestOtpDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], RequestOtpDto.prototype, "phone", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        'sms',
        'whatsapp'
    ]),
    _ts_metadata("design:type", typeof OtpChannel === "undefined" ? Object : OtpChannel)
], RequestOtpDto.prototype, "channel", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        'publish',
        'login',
        'track',
        'quote'
    ]),
    _ts_metadata("design:type", typeof OtpPurpose === "undefined" ? Object : OtpPurpose)
], RequestOtpDto.prototype, "purpose", void 0);
let VerifyOtpDto = class VerifyOtpDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], VerifyOtpDto.prototype, "requestId", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], VerifyOtpDto.prototype, "phone", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], VerifyOtpDto.prototype, "code", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        'publish',
        'login',
        'track',
        'quote'
    ]),
    _ts_metadata("design:type", typeof OtpPurpose === "undefined" ? Object : OtpPurpose)
], VerifyOtpDto.prototype, "purpose", void 0);
let OtpController = class OtpController {
    async request(dto) {
        return this.otpService.requestOtp(dto);
    }
    async verify(dto) {
        return this.otpService.verifyOtp(dto);
    }
    constructor(otpService){
        this.otpService = otpService;
    }
};
_ts_decorate([
    (0, _common.Post)('request'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof RequestOtpDto === "undefined" ? Object : RequestOtpDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OtpController.prototype, "request", null);
_ts_decorate([
    (0, _common.Post)('verify'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof VerifyOtpDto === "undefined" ? Object : VerifyOtpDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OtpController.prototype, "verify", null);
OtpController = _ts_decorate([
    (0, _common.Controller)('api/auth/phone'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _otpservice.OtpService === "undefined" ? Object : _otpservice.OtpService
    ])
], OtpController);

//# sourceMappingURL=otp.controller.js.map