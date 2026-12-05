"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SettingsController", {
    enumerable: true,
    get: function() {
        return SettingsController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _settingsservice = require("./settings.service");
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
let UpdatePriceMultiplierDto = class UpdatePriceMultiplierDto {
};
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0.1),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], UpdatePriceMultiplierDto.prototype, "multiplier", void 0);
let SettingsController = class SettingsController {
    async getSettings() {
        const priceMultiplier = await this.settingsService.getPriceMultiplier();
        return {
            priceMultiplier
        };
    }
    async getPriceMultiplier() {
        const multiplier = await this.settingsService.getPriceMultiplier();
        return {
            multiplier
        };
    }
    async updatePriceMultiplier(dto) {
        await this.settingsService.updatePriceMultiplier(dto.multiplier);
        const updatedCount = await this.settingsService.recalculateAllPrices(dto.multiplier);
        return {
            success: true,
            updatedCount
        };
    }
    constructor(settingsService){
        this.settingsService = settingsService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], SettingsController.prototype, "getSettings", null);
_ts_decorate([
    (0, _common.Get)('price-multiplier'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], SettingsController.prototype, "getPriceMultiplier", null);
_ts_decorate([
    (0, _common.Put)('price-multiplier'),
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof UpdatePriceMultiplierDto === "undefined" ? Object : UpdatePriceMultiplierDto
    ]),
    _ts_metadata("design:returntype", Promise)
], SettingsController.prototype, "updatePriceMultiplier", null);
SettingsController = _ts_decorate([
    (0, _common.Controller)('api/admin/settings'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _settingsservice.SettingsService === "undefined" ? Object : _settingsservice.SettingsService
    ])
], SettingsController);

//# sourceMappingURL=settings.controller.js.map