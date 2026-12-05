"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AdminServiceCenterController", {
    enumerable: true,
    get: function() {
        return AdminServiceCenterController;
    }
});
const _common = require("@nestjs/common");
const _servicecenterservice = require("./service-center.service");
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
let AdminServiceCenterController = class AdminServiceCenterController {
    async technicians(status) {
        return this.service.adminListTechnicians(status);
    }
    async createTechnician(dto) {
        return this.service.adminCreateTechnician(dto);
    }
    async setTechnicianStatus(id, dto) {
        return this.service.adminSetTechnicianStatus(id, dto.status);
    }
    async setTechnicianPhotoAccess(id, dto) {
        return this.service.adminSetTechnicianPhotoAccess(id, dto.photoAccess);
    }
    async updateTechnician(id, dto) {
        return this.service.adminUpdateTechnician(id, dto);
    }
    async technicianDetail(id) {
        return this.service.adminGetTechnician(id);
    }
    async setTechnicianAccount(id, dto) {
        return this.service.adminSetTechnicianAccount(id, dto);
    }
    async setTechnicianActive(id, dto) {
        return this.service.adminSetTechnicianActive(id, dto.isActive);
    }
    async deleteTechnician(id) {
        await this.service.adminDeleteTechnician(id);
        return {
            success: true
        };
    }
    // ── admin: banners ──────────────────────────────────────────
    async banners() {
        return this.service.adminListBanners();
    }
    async createBanner(dto) {
        return this.service.adminCreateBanner(dto);
    }
    async updateBanner(id, dto) {
        return this.service.adminUpdateBanner(id, dto);
    }
    async deleteBanner(id) {
        await this.service.adminDeleteBanner(id);
        return {
            success: true
        };
    }
    async bookings(status) {
        return this.service.adminListBookings(status);
    }
    async setBookingStatus(id, dto) {
        return this.service.adminSetBookingStatus(id, dto.status);
    }
    async stats() {
        return this.service.adminStats();
    }
    // ── 技师实时调度看板 / 报警 ───────────────────────────────
    async technicianLive() {
        return this.service.adminTechnicianLive();
    }
    async technicianAlerts(status) {
        return this.service.adminTechnicianAlerts(status);
    }
    async alertHistory(status, technicianId, days, onlyFalse) {
        return this.service.adminAlertHistory({
            status,
            technicianId,
            days: days ? Number(days) : undefined,
            onlyFalse: onlyFalse === '1' || onlyFalse === 'true'
        });
    }
    async resolveAlert(id, body) {
        return this.service.adminResolveAlert(id, body?.note);
    }
    async flagAlert(id, body) {
        return this.service.adminFlagAlert(id, !!body?.isFalse);
    }
    async forceOffline(id) {
        return this.service.adminForceOffline(id);
    }
    // ── 日结对账（现金交接 + 技师提成）─────────────────────────
    async settlements(date) {
        return this.service.adminSettlements(date);
    }
    async generateSettlements(dto) {
        return this.service.adminGenerateSettlements(dto?.date);
    }
    async confirmSettlement(id) {
        return this.service.adminConfirmSettlement(id);
    }
    // ── 技师缴费（技师 → 平台）：开单 / 审核凭证 ──
    async payments(status) {
        return this.service.adminPayments(status);
    }
    async createPayment(dto) {
        return this.service.adminCreatePayment(dto);
    }
    async reviewPayment(id, dto) {
        return this.service.adminReviewPayment(id, dto);
    }
    async broadcast(dto) {
        if (!dto.title || !dto.body) {
            return {
                ok: false,
                error: '标题和内容不能为空'
            };
        }
        return this.service.broadcastToCustomers(dto.title, dto.body, dto.category || 'promo', dto.link || '/');
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:view'),
    (0, _common.Get)('technicians'),
    _ts_param(0, (0, _common.Query)('status')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "technicians", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Post)('technicians'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "createTechnician", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Put)('technicians/:id/status'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "setTechnicianStatus", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Put)('technicians/:id/photo-access'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "setTechnicianPhotoAccess", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Patch)('technicians/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "updateTechnician", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:view'),
    (0, _common.Get)('technicians/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "technicianDetail", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Put)('technicians/:id/account'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "setTechnicianAccount", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Put)('technicians/:id/active'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "setTechnicianActive", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Delete)('technicians/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "deleteTechnician", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Get)('banners'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "banners", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Post)('banners'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "createBanner", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Patch)('banners/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "updateBanner", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('products:manage'),
    (0, _common.Delete)('banners/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "deleteBanner", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Get)('bookings'),
    _ts_param(0, (0, _common.Query)('status')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "bookings", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Put)('bookings/:id/status'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "setBookingStatus", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('dashboard:view'),
    (0, _common.Get)('service-stats'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "stats", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:view'),
    (0, _common.Get)('technician-live'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "technicianLive", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:view'),
    (0, _common.Get)('technician-alerts'),
    _ts_param(0, (0, _common.Query)('status')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "technicianAlerts", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:view'),
    (0, _common.Get)('technician-alerts/history'),
    _ts_param(0, (0, _common.Query)('status')),
    _ts_param(1, (0, _common.Query)('technicianId')),
    _ts_param(2, (0, _common.Query)('days')),
    _ts_param(3, (0, _common.Query)('onlyFalse')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "alertHistory", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Post)('technician-alerts/:id/resolve'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "resolveAlert", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Post)('technician-alerts/:id/flag'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "flagAlert", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Put)('technicians/:id/offline'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "forceOffline", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:view'),
    (0, _common.Get)('technician-settlements'),
    _ts_param(0, (0, _common.Query)('date')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "settlements", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Post)('technician-settlements/generate'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "generateSettlements", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Post)('technician-settlements/:id/confirm'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "confirmSettlement", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:view'),
    (0, _common.Get)('technician-payments'),
    _ts_param(0, (0, _common.Query)('status')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "payments", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Post)('technician-payments'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "createPayment", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('technicians:manage'),
    (0, _common.Put)('technician-payments/:id/review'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "reviewPayment", null);
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Post)('notifications/broadcast'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AdminServiceCenterController.prototype, "broadcast", null);
AdminServiceCenterController = _ts_decorate([
    (0, _common.Controller)('api/admin'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _servicecenterservice.ServiceCenterService === "undefined" ? Object : _servicecenterservice.ServiceCenterService
    ])
], AdminServiceCenterController);

//# sourceMappingURL=admin-service-center.controller.js.map