"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OrdersController", {
    enumerable: true,
    get: function() {
        return OrdersController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _classtransformer = require("class-transformer");
const _ordersservice = require("./orders.service");
const _authservice = require("../auth/auth.service");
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
let OrderItemDto = class OrderItemDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], OrderItemDto.prototype, "productId", void 0);
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(1),
    _ts_metadata("design:type", Number)
], OrderItemDto.prototype, "quantity", void 0);
let CreateOrderDto = class CreateOrderDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "customerName", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "customerEmail", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "customerPhone", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "shippingAddress", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "city", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "emirate", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsIn)([
        'card',
        'link',
        'transfer'
    ]),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "paymentMethod", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "couponCode", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "paymentReference", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "paymentNote", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateOrderDto.prototype, "countryCode", void 0);
_ts_decorate([
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>OrderItemDto),
    _ts_metadata("design:type", Array)
], CreateOrderDto.prototype, "items", void 0);
let PaymentSubmitDto = class PaymentSubmitDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentSubmitDto.prototype, "intentId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentSubmitDto.prototype, "cardNumber", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentSubmitDto.prototype, "cardHolder", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentSubmitDto.prototype, "expiryMonth", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentSubmitDto.prototype, "expiryYear", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentSubmitDto.prototype, "cvv", void 0);
let TransferSubmitDto = class TransferSubmitDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], TransferSubmitDto.prototype, "reference", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], TransferSubmitDto.prototype, "note", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], TransferSubmitDto.prototype, "proofUrl", void 0);
let PaymentIntentDto = class PaymentIntentDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "intentId", void 0);
let RefundDto = class RefundDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], RefundDto.prototype, "amountAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RefundDto.prototype, "method", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RefundDto.prototype, "reference", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RefundDto.prototype, "reason", void 0);
let UpdateOrderStatusDto = class UpdateOrderStatusDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateOrderStatusDto.prototype, "status", void 0);
let LogisticsDto = class LogisticsDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], LogisticsDto.prototype, "carrier", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], LogisticsDto.prototype, "trackingNo", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], LogisticsDto.prototype, "status", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], LogisticsDto.prototype, "note", void 0);
let OrdersController = class OrdersController {
    async create(req, dto) {
        let customerId;
        const authHeader = req.headers['x-customer-auth'];
        if (authHeader) {
            const resolved = this.authService.verifyToken(authHeader);
            if (resolved) customerId = resolved;
        }
        return this.ordersService.create({
            ...dto,
            customerId
        });
    }
    async validateCoupon(body) {
        return this.ordersService.validateCoupon(body.code || '', Number(body.subtotal ?? 0), body.customerId);
    }
    async findOne(id) {
        return this.ordersService.findOne(id);
    }
    async submitPayment(id, dto) {
        return this.ordersService.submitPayment(id, dto.intentId);
    }
    async rememberIntent(id, dto) {
        return this.ordersService.rememberIntent(id, dto.intentId);
    }
    async paymentState(id) {
        return this.ordersService.paymentState(id);
    }
    async submitTransfer(id, dto) {
        return this.ordersService.submitTransfer(id, dto.reference, dto.note, dto.proofUrl);
    }
    // ---- Customer: my orders ----
    async findMyOrders(req) {
        const customerId = this.resolveCustomer(req);
        return this.ordersService.findMyOrders(customerId);
    }
    async findMyOrder(req, id) {
        const customerId = this.resolveCustomer(req);
        return this.ordersService.findMyOrder(customerId, id);
    }
    resolveCustomer(req) {
        const authHeader = req.headers['x-customer-auth'];
        if (!authHeader) {
            throw new _common.UnauthorizedException('未登录');
        }
        const customerId = this.authService.verifyToken(authHeader);
        if (!customerId) {
            throw new _common.UnauthorizedException('登录已失效');
        }
        return customerId;
    }
    // ---- Admin ----
    async findAdminList(page, pageSize, status, search) {
        return this.ordersService.findAdminList({
            page: page ? parseInt(page, 10) : undefined,
            pageSize: pageSize ? parseInt(pageSize, 10) : undefined,
            status,
            search
        });
    }
    async findAdminOne(id) {
        return this.ordersService.findAdminOne(id);
    }
    async updateStatus(id, dto) {
        return this.ordersService.updateStatus(id, dto.status);
    }
    async markPaid(id) {
        return this.ordersService.markPaid(id);
    }
    async confirmIntent(id, dto) {
        return this.ordersService.adminConfirmIntent(id, dto.intentId);
    }
    async listRefunds(id) {
        return this.ordersService.adminListRefunds(id);
    }
    async refund(id, dto) {
        // 只创建退款申请，真正退款必须走下面的审批接口
        return this.ordersService.adminRequestRefund(id, dto);
    }
    async approveRefund(id) {
        return this.ordersService.adminApproveRefund(id);
    }
    async rejectRefund(id, dto) {
        return this.ordersService.adminRejectRefund(id, String(dto?.reason || ''));
    }
    async getLogistics(id) {
        return this.ordersService.getLogistics(id);
    }
    async saveLogistics(id, dto) {
        return this.ordersService.saveLogistics(id, dto);
    }
    constructor(ordersService, authService){
        this.ordersService = ordersService;
        this.authService = authService;
    }
};
_ts_decorate([
    (0, _common.Post)('orders'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof CreateOrderDto === "undefined" ? Object : CreateOrderDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "create", null);
_ts_decorate([
    (0, _common.Post)('orders/validate-coupon'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "validateCoupon", null);
_ts_decorate([
    (0, _common.Get)('orders/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Post)('orders/:id/payment'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof PaymentSubmitDto === "undefined" ? Object : PaymentSubmitDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "submitPayment", null);
_ts_decorate([
    (0, _common.Post)('orders/:id/payment-intent'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof PaymentIntentDto === "undefined" ? Object : PaymentIntentDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "rememberIntent", null);
_ts_decorate([
    (0, _common.Get)('orders/:id/payment-state'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "paymentState", null);
_ts_decorate([
    (0, _common.Post)('orders/:id/transfer'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof TransferSubmitDto === "undefined" ? Object : TransferSubmitDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "submitTransfer", null);
_ts_decorate([
    (0, _common.Get)('me/orders'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "findMyOrders", null);
_ts_decorate([
    (0, _common.Get)('me/orders/:id'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "findMyOrder", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Get)('admin/orders'),
    _ts_param(0, (0, _common.Query)('page')),
    _ts_param(1, (0, _common.Query)('pageSize')),
    _ts_param(2, (0, _common.Query)('status')),
    _ts_param(3, (0, _common.Query)('search')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "findAdminList", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Get)('admin/orders/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "findAdminOne", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Patch)('admin/orders/:id/status'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof UpdateOrderStatusDto === "undefined" ? Object : UpdateOrderStatusDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "updateStatus", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Post)('admin/orders/:id/pay'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "markPaid", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Post)('admin/orders/:id/confirm-intent'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof PaymentSubmitDto === "undefined" ? Object : PaymentSubmitDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "confirmIntent", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Get)('admin/orders/:id/refunds'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "listRefunds", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Post)('admin/orders/:id/refund'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof RefundDto === "undefined" ? Object : RefundDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "refund", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:refund:approve'),
    (0, _common.Post)('admin/order-refunds/:id/approve'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "approveRefund", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:refund:approve'),
    (0, _common.Post)('admin/order-refunds/:id/reject'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "rejectRefund", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Get)('admin/orders/:id/logistics'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "getLogistics", null);
_ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('orders:manage'),
    (0, _common.Put)('admin/orders/:id/logistics'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof LogisticsDto === "undefined" ? Object : LogisticsDto
    ]),
    _ts_metadata("design:returntype", Promise)
], OrdersController.prototype, "saveLogistics", null);
OrdersController = _ts_decorate([
    (0, _common.Controller)('api'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _ordersservice.OrdersService === "undefined" ? Object : _ordersservice.OrdersService,
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService
    ])
], OrdersController);

//# sourceMappingURL=orders.controller.js.map