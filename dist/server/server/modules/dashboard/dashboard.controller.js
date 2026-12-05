"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardController", {
    enumerable: true,
    get: function() {
        return DashboardController;
    }
});
const _common = require("@nestjs/common");
const _dashboardservice = require("./dashboard.service");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _requirepermissiondecorator = require("../admin-auth/require-permission.decorator");
const _dashboarddto = require("./dashboard.dto");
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
let DashboardController = class DashboardController {
    async getStats() {
        return this.dashboardService.getStats();
    }
    async getTrend(query) {
        const params = {
            days: query.days
        };
        return this.dashboardService.getSalesTrend(params);
    }
    async getCategorySales() {
        return this.dashboardService.getCategorySales();
    }
    constructor(dashboardService){
        this.dashboardService = dashboardService;
    }
};
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('dashboard:view'),
    (0, _common.Get)('stats'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], DashboardController.prototype, "getStats", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('dashboard:view'),
    (0, _common.Get)('trend'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dashboarddto.DashboardTrendDto === "undefined" ? Object : _dashboarddto.DashboardTrendDto
    ]),
    _ts_metadata("design:returntype", Promise)
], DashboardController.prototype, "getTrend", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('dashboard:view'),
    (0, _common.Get)('category-sales'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], DashboardController.prototype, "getCategorySales", null);
DashboardController = _ts_decorate([
    (0, _common.Controller)('api/admin/dashboard'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dashboardservice.DashboardService === "undefined" ? Object : _dashboardservice.DashboardService
    ])
], DashboardController);

//# sourceMappingURL=dashboard.controller.js.map