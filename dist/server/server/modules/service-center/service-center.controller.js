"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ServiceCenterController", {
    enumerable: true,
    get: function() {
        return ServiceCenterController;
    }
});
const _common = require("@nestjs/common");
const _servicecenterservice = require("./service-center.service");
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
function resolveCustomerId(authHeader) {
    if (!authHeader) throw new _common.UnauthorizedException('未登录');
    try {
        const payloadB64 = authHeader.split('.')[0];
        const payload = JSON.parse(Buffer.from(payloadB64, 'base64').toString('utf8'));
        if (!payload.sub) throw new Error('no sub');
        return payload.sub;
    } catch  {
        throw new _common.UnauthorizedException('登录已失效');
    }
}
let ServiceCenterController = class ServiceCenterController {
    // ── banners ──
    async banners() {
        return this.service.listBanners();
    }
    // ── technicians: public ──
    async technicianReviews(id) {
        return this.service.listReviews(id);
    }
    async addTechnicianReview(auth, id, dto) {
        let customerId = null;
        if (auth) {
            try {
                customerId = resolveCustomerId(auth);
            } catch  {
                customerId = null; // 游客可匿名评价
            }
        }
        return this.service.addReview(id, dto, customerId);
    }
    async technicians(serviceType) {
        return this.service.listTechnicians(serviceType);
    }
    async technicianDetail(id) {
        return this.service.getTechnician(id);
    }
    // ── technician own profile (customer token) ──
    async myTechnician(auth) {
        const customerId = resolveCustomerId(auth);
        return this.service.getMyTechnician(customerId);
    }
    async apply(auth, dto) {
        const customerId = resolveCustomerId(auth);
        return this.service.applyTechnician(customerId, dto);
    }
    /** 技师入口注册/登录即登记意向：后台立刻能看到「这是技师」，不会藏在会员里 */ async registerIntent(auth, dto) {
        const customerId = resolveCustomerId(auth);
        return this.service.registerTechnicianIntent(customerId, dto?.displayName);
    }
    async updateMine(auth, dto) {
        const customerId = resolveCustomerId(auth);
        return this.service.updateMyTechnician(customerId, dto);
    }
    // ── bookings ──
    async createBooking(auth, dto) {
        let customerId = null;
        if (auth) {
            try {
                customerId = resolveCustomerId(auth);
            } catch  {
                customerId = null; // 游客可预约
            }
        }
        return this.service.createBooking({
            ...dto,
            customerId
        });
    }
    async myBookings(auth, asRole) {
        const customerId = resolveCustomerId(auth);
        if (asRole === 'technician') {
            return this.service.listMyBookingsAsTechnician(customerId);
        }
        return this.service.listMyBookingsAsCustomer(customerId);
    }
    async updateMyBookingStatus(auth, id, dto) {
        const customerId = resolveCustomerId(auth);
        return this.service.updateMyBookingStatus(customerId, id, dto.status);
    }
    async rescheduleMyBooking(auth, id, dto) {
        const customerId = resolveCustomerId(auth);
        return this.service.rescheduleMyBooking(customerId, id, dto.scheduledAt);
    }
    // ── notifications ──
    async myNotifications(auth) {
        const customerId = resolveCustomerId(auth);
        return this.service.listNotifications(customerId);
    }
    async markRead(auth) {
        const customerId = resolveCustomerId(auth);
        await this.service.markAllRead(customerId);
        return {
            ok: true
        };
    }
    // ── push subscriptions ──
    async subscribe(auth, dto) {
        const customerId = resolveCustomerId(auth);
        return this.service.subscribePush(customerId, dto);
    }
    async unsubscribe(auth, dto) {
        const customerId = resolveCustomerId(auth);
        await this.service.unsubscribePush(customerId, dto.endpoint);
        return {
            ok: true
        };
    }
    // ── 技师工作台（技师本人，客户 token）──────────────────────
    async workbench(auth) {
        return this.service.techWorkbench(resolveCustomerId(auth));
    }
    async setShift(auth, dto) {
        return this.service.techSetShift(resolveCustomerId(auth), !!dto.online);
    }
    async heartbeat(auth) {
        return this.service.techHeartbeat(resolveCustomerId(auth));
    }
    async updateProfile(auth, dto) {
        return this.service.techUpdateProfile(resolveCustomerId(auth), dto);
    }
    async acceptBooking(auth, id) {
        return this.service.techAcceptBooking(resolveCustomerId(auth), id);
    }
    async techBookingStatus(auth, id, dto) {
        return this.service.techUpdateBookingStatus(resolveCustomerId(auth), id, dto.status);
    }
    async settleBooking(auth, id, dto) {
        return this.service.techSettleBooking(resolveCustomerId(auth), id, dto);
    }
    async geoPing(auth, id, dto) {
        return this.service.techGeoPing(resolveCustomerId(auth), id, dto);
    }
    async overtime(auth, id, dto) {
        return this.service.techSetOvertime(resolveCustomerId(auth), id, dto);
    }
    async sos(auth, dto) {
        return this.service.techSos(resolveCustomerId(auth), dto);
    }
    async daySettlement(auth) {
        return this.service.techDaySettlement(resolveCustomerId(auth));
    }
    async submitDay(auth, dto) {
        return this.service.techSubmitDay(resolveCustomerId(auth), dto);
    }
    // ── 技师端：缴费 / 服务价格 / 评价 / 收入 ──
    async myPayments(auth) {
        return this.service.techPayments(resolveCustomerId(auth));
    }
    async submitPaymentProof(auth, id, dto) {
        return this.service.techSubmitPaymentProof(resolveCustomerId(auth), id, dto);
    }
    async myServices(auth) {
        return this.service.techServices(resolveCustomerId(auth));
    }
    async updateMyServices(auth, dto) {
        return this.service.techUpdateServices(resolveCustomerId(auth), dto?.items);
    }
    async myReviews(auth) {
        return this.service.techReviews(resolveCustomerId(auth));
    }
    async myEarnings(auth) {
        return this.service.techEarnings(resolveCustomerId(auth));
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)('banners'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "banners", null);
_ts_decorate([
    (0, _common.Get)('technicians/:id/reviews'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "technicianReviews", null);
_ts_decorate([
    (0, _common.Post)('technicians/:id/reviews'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "addTechnicianReview", null);
_ts_decorate([
    (0, _common.Get)('technicians'),
    _ts_param(0, (0, _common.Query)('service_type')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "technicians", null);
_ts_decorate([
    (0, _common.Get)('technicians/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "technicianDetail", null);
_ts_decorate([
    (0, _common.Get)('me/technician'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "myTechnician", null);
_ts_decorate([
    (0, _common.Post)('technicians/apply'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "apply", null);
_ts_decorate([
    (0, _common.Post)('technicians/intent'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "registerIntent", null);
_ts_decorate([
    (0, _common.Put)('technicians/me'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "updateMine", null);
_ts_decorate([
    (0, _common.Post)('bookings'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "createBooking", null);
_ts_decorate([
    (0, _common.Get)('me/bookings'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Query)('as')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "myBookings", null);
_ts_decorate([
    (0, _common.Put)('me/bookings/:id/status'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "updateMyBookingStatus", null);
_ts_decorate([
    (0, _common.Put)('me/bookings/:id/reschedule'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "rescheduleMyBooking", null);
_ts_decorate([
    (0, _common.Get)('me/notifications'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "myNotifications", null);
_ts_decorate([
    (0, _common.Post)('me/notifications/read'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "markRead", null);
_ts_decorate([
    (0, _common.Post)('me/push/subscribe'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "subscribe", null);
_ts_decorate([
    (0, _common.Post)('me/push/unsubscribe'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "unsubscribe", null);
_ts_decorate([
    (0, _common.Get)('technician/workbench'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "workbench", null);
_ts_decorate([
    (0, _common.Put)('technician/shift'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "setShift", null);
_ts_decorate([
    (0, _common.Post)('technician/heartbeat'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "heartbeat", null);
_ts_decorate([
    (0, _common.Put)('technician/profile'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "updateProfile", null);
_ts_decorate([
    (0, _common.Post)('technician/bookings/:id/accept'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "acceptBooking", null);
_ts_decorate([
    (0, _common.Put)('technician/bookings/:id/status'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "techBookingStatus", null);
_ts_decorate([
    (0, _common.Post)('technician/bookings/:id/settle'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "settleBooking", null);
_ts_decorate([
    (0, _common.Post)('technician/bookings/:id/geo'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "geoPing", null);
_ts_decorate([
    (0, _common.Post)('technician/bookings/:id/overtime'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "overtime", null);
_ts_decorate([
    (0, _common.Post)('technician/sos'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "sos", null);
_ts_decorate([
    (0, _common.Get)('technician/settlement'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "daySettlement", null);
_ts_decorate([
    (0, _common.Post)('technician/settlement/submit'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "submitDay", null);
_ts_decorate([
    (0, _common.Get)('technician/payments'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "myPayments", null);
_ts_decorate([
    (0, _common.Post)('technician/payments/:id/proof'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "submitPaymentProof", null);
_ts_decorate([
    (0, _common.Get)('technician/services'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "myServices", null);
_ts_decorate([
    (0, _common.Put)('technician/services'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "updateMyServices", null);
_ts_decorate([
    (0, _common.Get)('technician/reviews'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "myReviews", null);
_ts_decorate([
    (0, _common.Get)('technician/earnings'),
    _ts_param(0, (0, _common.Headers)('x-customer-auth')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ServiceCenterController.prototype, "myEarnings", null);
ServiceCenterController = _ts_decorate([
    (0, _common.Controller)('api'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _servicecenterservice.ServiceCenterService === "undefined" ? Object : _servicecenterservice.ServiceCenterService
    ])
], ServiceCenterController);

//# sourceMappingURL=service-center.controller.js.map