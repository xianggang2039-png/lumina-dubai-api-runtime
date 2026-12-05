"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InventoryController", {
    enumerable: true,
    get: function() {
        return InventoryController;
    }
});
const _common = require("@nestjs/common");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _requirepermissiondecorator = require("../admin-auth/require-permission.decorator");
const _inventoryservice = require("./inventory.service");
const _inventorydto = require("./inventory.dto");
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
let InventoryController = class InventoryController {
    async getLogs(query) {
        return this.inventoryService.findLogs(query);
    }
    async getLowStock(query) {
        return this.inventoryService.getLowStock(query);
    }
    async getLowStockCount(query) {
        return this.inventoryService.getLowStockCount(query);
    }
    async adjustStock(body, req) {
        const operatorName = req.adminContext?.admin?.fullName;
        return this.inventoryService.adjustStock(body, operatorName);
    }
    constructor(inventoryService){
        this.inventoryService = inventoryService;
    }
};
_ts_decorate([
    (0, _common.Get)('logs'),
    (0, _requirepermissiondecorator.RequirePermission)('inventory:view'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _inventorydto.InventoryListQueryDto === "undefined" ? Object : _inventorydto.InventoryListQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], InventoryController.prototype, "getLogs", null);
_ts_decorate([
    (0, _common.Get)('low-stock'),
    (0, _requirepermissiondecorator.RequirePermission)('inventory:view'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _inventorydto.LowStockQueryDto === "undefined" ? Object : _inventorydto.LowStockQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], InventoryController.prototype, "getLowStock", null);
_ts_decorate([
    (0, _common.Get)('low-stock/count'),
    (0, _requirepermissiondecorator.RequirePermission)('inventory:view'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _inventorydto.LowStockQueryDto === "undefined" ? Object : _inventorydto.LowStockQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], InventoryController.prototype, "getLowStockCount", null);
_ts_decorate([
    (0, _common.Post)('adjust'),
    (0, _requirepermissiondecorator.RequirePermission)('inventory:manage'),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _inventorydto.StockAdjustDto === "undefined" ? Object : _inventorydto.StockAdjustDto,
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], InventoryController.prototype, "adjustStock", null);
InventoryController = _ts_decorate([
    (0, _common.Controller)('api/admin/inventory'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _inventoryservice.InventoryService === "undefined" ? Object : _inventoryservice.InventoryService
    ])
], InventoryController);

//# sourceMappingURL=inventory.controller.js.map