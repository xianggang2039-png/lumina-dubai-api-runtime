"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SettingsService", {
    enumerable: true,
    get: function() {
        return SettingsService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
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
const DEFAULT_PRICE_MULTIPLIER = 3;
const PRICE_MULTIPLIER_KEY = 'price_multiplier';
let SettingsService = class SettingsService {
    async getPriceMultiplier() {
        const rows = await this.db.select({
            settingValue: _schema.appSettings.settingValue
        }).from(_schema.appSettings).where((0, _drizzleorm.eq)(_schema.appSettings.settingKey, PRICE_MULTIPLIER_KEY));
        if (rows.length === 0) {
            return DEFAULT_PRICE_MULTIPLIER;
        }
        const value = parseFloat(rows[0].settingValue);
        return isNaN(value) ? DEFAULT_PRICE_MULTIPLIER : value;
    }
    async updatePriceMultiplier(multiplier) {
        if (!multiplier || multiplier <= 0) {
            throw new _common.BadRequestException('价格倍率必须大于 0');
        }
        if (multiplier > 100) {
            throw new _common.BadRequestException('价格倍率不能超过 100');
        }
        const valueStr = String(multiplier);
        const existing = await this.db.select({
            id: _schema.appSettings.id
        }).from(_schema.appSettings).where((0, _drizzleorm.eq)(_schema.appSettings.settingKey, PRICE_MULTIPLIER_KEY));
        if (existing.length === 0) {
            await this.db.insert(_schema.appSettings).values({
                settingKey: PRICE_MULTIPLIER_KEY,
                settingValue: valueStr
            });
        } else {
            await this.db.update(_schema.appSettings).set({
                settingValue: valueStr
            }).where((0, _drizzleorm.eq)(_schema.appSettings.settingKey, PRICE_MULTIPLIER_KEY));
        }
        return multiplier;
    }
    async recalculateAllPrices(multiplier) {
        const result = await this.db.update(_schema.products).set({
            salePriceAed: (0, _drizzleorm.sql)`${_schema.products.purchasePriceCny} * ${multiplier}`
        }).returning({
            id: _schema.products.id
        });
        return result.length;
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(SettingsService.name);
    }
};
SettingsService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], SettingsService);

//# sourceMappingURL=settings.service.js.map