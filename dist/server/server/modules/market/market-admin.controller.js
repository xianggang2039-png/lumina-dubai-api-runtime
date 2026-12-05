"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketAdminController", {
    enumerable: true,
    get: function() {
        return MarketAdminController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _requirepermissiondecorator = require("../admin-auth/require-permission.decorator");
const _marketpostsservice = require("./market-posts.service");
const _marketquotesservice = require("./market-quotes.service");
const _escrowservice = require("./escrow.service");
const _marketadminservice = require("./market-admin.service");
const _databasemodule = require("../../database/database.module");
const _schema = require("../../database/schema");
const _drizzleorm = require("drizzle-orm");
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
let ApproveDto = class ApproveDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ApproveDto.prototype, "id", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], ApproveDto.prototype, "commissionRateBps", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ApproveDto.prototype, "titleZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ApproveDto.prototype, "titleEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ApproveDto.prototype, "titleAr", void 0);
let RejectDto = class RejectDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RejectDto.prototype, "id", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], RejectDto.prototype, "reason", void 0);
let UpdatePostDto = class UpdatePostDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdatePostDto.prototype, "status", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], UpdatePostDto.prototype, "commissionRateBps", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdatePostDto.prototype, "isEscrowEligible", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdatePostDto.prototype, "titleZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdatePostDto.prototype, "titleEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdatePostDto.prototype, "titleAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Object)
], UpdatePostDto.prototype, "expiresAt", void 0);
let ResolveDisputeDto = class ResolveDisputeDto {
};
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'resolved_buyer',
        'resolved_seller',
        'split'
    ]),
    _ts_metadata("design:type", String)
], ResolveDisputeDto.prototype, "resolution", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], ResolveDisputeDto.prototype, "refundAmountAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ResolveDisputeDto.prototype, "note", void 0);
let MarketAdminController = class MarketAdminController {
    async stats() {
        return this.adminService.stats();
    }
    async listPosts(query) {
        return this.postsService.findAdminList({
            page: query.page ? parseInt(query.page, 10) : undefined,
            pageSize: query.pageSize ? parseInt(query.pageSize, 10) : undefined,
            type: query.type,
            status: query.status,
            search: query.search,
            originCity: query.originCity,
            escrowOnly: query.escrowOnly === 'true',
            sortBy: query.sortBy,
            includeAllStatuses: true
        });
    }
    async approve(id, dto) {
        return this.postsService.approve(id, dto);
    }
    async reject(id, dto) {
        return this.postsService.reject(id, dto.reason);
    }
    async update(id, dto) {
        return this.postsService.update(id, dto);
    }
    async listQuotes(status) {
        return this.quotesService.adminList(status);
    }
    async acceptQuote(id) {
        return this.quotesService.setStatus(id, 'accepted');
    }
    async rejectQuote(id) {
        return this.quotesService.setStatus(id, 'rejected');
    }
    async listEscrows(query) {
        return this.escrowService.adminList({
            status: query.status,
            type: query.type,
            search: query.search,
            page: query.page ? parseInt(query.page, 10) : undefined,
            pageSize: query.pageSize ? parseInt(query.pageSize, 10) : undefined
        });
    }
    async listDisputes() {
        return this.adminService.listDisputes();
    }
    async resolveDispute(id, dto) {
        const disputeRows = await this.db.select().from(_schema.escrowDisputes).where((0, _drizzleorm.eq)(_schema.escrowDisputes.id, id)).limit(1);
        if (disputeRows.length === 0) throw new _common.BadRequestException('纠纷记录不存在');
        const orderRows = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, disputeRows[0].orderId)).limit(1);
        if (orderRows.length === 0) throw new _common.BadRequestException('关联担保订单不存在');
        return this.escrowService.action(orderRows[0].orderNo, {
            action: 'resolve_dispute',
            actorPhone: orderRows[0].buyerPhone,
            resolution: dto.resolution,
            refundAmountAed: dto.refundAmountAed,
            note: dto.note
        }, true);
    }
    async listCommission(entryType, page, pageSize) {
        return this.adminService.listCommission(entryType, page ? parseInt(page, 10) : undefined, pageSize ? parseInt(pageSize, 10) : undefined);
    }
    constructor(postsService, quotesService, escrowService, adminService, db){
        this.postsService = postsService;
        this.quotesService = quotesService;
        this.escrowService = escrowService;
        this.adminService = adminService;
        this.db = db;
    }
};
_ts_decorate([
    (0, _common.Get)('stats'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "stats", null);
_ts_decorate([
    (0, _common.Get)('posts'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Record === "undefined" ? Object : Record
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "listPosts", null);
_ts_decorate([
    (0, _common.Post)('posts/:id/approve'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof ApproveDto === "undefined" ? Object : ApproveDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "approve", null);
_ts_decorate([
    (0, _common.Post)('posts/:id/reject'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof RejectDto === "undefined" ? Object : RejectDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "reject", null);
_ts_decorate([
    (0, _common.Patch)('posts/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof UpdatePostDto === "undefined" ? Object : UpdatePostDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "update", null);
_ts_decorate([
    (0, _common.Get)('quotes'),
    _ts_param(0, (0, _common.Query)('status')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "listQuotes", null);
_ts_decorate([
    (0, _common.Post)('quotes/:id/accept'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "acceptQuote", null);
_ts_decorate([
    (0, _common.Post)('quotes/:id/reject'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "rejectQuote", null);
_ts_decorate([
    (0, _common.Get)('escrows'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Record === "undefined" ? Object : Record
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "listEscrows", null);
_ts_decorate([
    (0, _common.Get)('disputes'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "listDisputes", null);
_ts_decorate([
    (0, _common.Post)('disputes/:id/resolve'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof ResolveDisputeDto === "undefined" ? Object : ResolveDisputeDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "resolveDispute", null);
_ts_decorate([
    (0, _common.Get)('commission'),
    _ts_param(0, (0, _common.Query)('entryType')),
    _ts_param(1, (0, _common.Query)('page')),
    _ts_param(2, (0, _common.Query)('pageSize')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketAdminController.prototype, "listCommission", null);
MarketAdminController = _ts_decorate([
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    (0, _requirepermissiondecorator.RequirePermission)('market:manage'),
    (0, _common.Controller)('api/admin/market'),
    _ts_param(4, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _marketpostsservice.MarketPostsService === "undefined" ? Object : _marketpostsservice.MarketPostsService,
        typeof _marketquotesservice.MarketQuotesService === "undefined" ? Object : _marketquotesservice.MarketQuotesService,
        typeof _escrowservice.EscrowService === "undefined" ? Object : _escrowservice.EscrowService,
        typeof _marketadminservice.MarketAdminService === "undefined" ? Object : _marketadminservice.MarketAdminService,
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], MarketAdminController);

//# sourceMappingURL=market-admin.controller.js.map