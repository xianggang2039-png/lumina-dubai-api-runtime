"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketController", {
    enumerable: true,
    get: function() {
        return MarketController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _marketcategoriesservice = require("./market-categories.service");
const _marketpostsservice = require("./market-posts.service");
const _marketquotesservice = require("./market-quotes.service");
const _escrowservice = require("./escrow.service");
const _ratelimit = require("./rate-limit");
const _marketplaceinterface = require("../../../shared/marketplace.interface");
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
// ---- DTO ---------------------------------------------------------------- //
let CreatePostDto = class CreatePostDto {
};
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'supply',
        'demand'
    ]),
    _ts_metadata("design:type", typeof _marketplaceinterface.MarketPostType === "undefined" ? Object : _marketplaceinterface.MarketPostType)
], CreatePostDto.prototype, "type", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "categoryId", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "titleZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "titleEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "titleAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "summaryZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "summaryEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "summaryAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "descriptionZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "descriptionEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "descriptionAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "moq", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "unit", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "priceCny", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "priceMinAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "priceMaxAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreatePostDto.prototype, "sampleAvailable", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "leadTimeDays", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "originCity", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "targetQty", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "targetBudgetAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "targetDeliveryDate", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], CreatePostDto.prototype, "images", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], CreatePostDto.prototype, "tags", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreatePostDto.prototype, "isEscrowEligible", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "contactName", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "contactPhone", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "contactWhatsapp", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "contactWechat", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "companyName", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreatePostDto.prototype, "verifyToken", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "locale", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "website", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "companyUrl", void 0);
let CreateQuoteDto = class CreateQuoteDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateQuoteDto.prototype, "postId", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateQuoteDto.prototype, "supplierName", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateQuoteDto.prototype, "supplierPhone", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateQuoteDto.prototype, "supplierWhatsapp", void 0);
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], CreateQuoteDto.prototype, "unitPriceAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreateQuoteDto.prototype, "moq", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], CreateQuoteDto.prototype, "leadTimeDays", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateQuoteDto.prototype, "message", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateQuoteDto.prototype, "verifyToken", void 0);
let CreateEscrowDto = class CreateEscrowDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateEscrowDto.prototype, "postId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateEscrowDto.prototype, "quoteId", void 0);
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'supply',
        'demand'
    ]),
    _ts_metadata("design:type", typeof _marketplaceinterface.MarketPostType === "undefined" ? Object : _marketplaceinterface.MarketPostType)
], CreateEscrowDto.prototype, "type", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateEscrowDto.prototype, "buyerName", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateEscrowDto.prototype, "buyerPhone", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateEscrowDto.prototype, "buyerWhatsapp", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateEscrowDto.prototype, "sellerName", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateEscrowDto.prototype, "sellerPhone", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateEscrowDto.prototype, "sellerCompany", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CreateEscrowDto.prototype, "goodsTitleZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateEscrowDto.prototype, "goodsTitleEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateEscrowDto.prototype, "goodsTitleAr", void 0);
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(1),
    _ts_metadata("design:type", Number)
], CreateEscrowDto.prototype, "quantity", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], CreateEscrowDto.prototype, "unit", void 0);
_ts_decorate([
    (0, _classvalidator.IsNumber)(),
    (0, _classvalidator.Min)(0),
    _ts_metadata("design:type", Number)
], CreateEscrowDto.prototype, "unitPriceAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], CreateEscrowDto.prototype, "shippingFeeAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], CreateEscrowDto.prototype, "escrowFeeAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], CreateEscrowDto.prototype, "commissionRateBps", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], CreateEscrowDto.prototype, "inspectionDays", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreateEscrowDto.prototype, "locale", void 0);
let EscrowActionDto = class EscrowActionDto {
};
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'pay',
        'mark_shipped',
        'mark_in_transit',
        'mark_delivered',
        'confirm',
        'open_dispute',
        'resolve_dispute',
        'cancel'
    ]),
    _ts_metadata("design:type", Object)
], EscrowActionDto.prototype, "action", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], EscrowActionDto.prototype, "actorPhone", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], EscrowActionDto.prototype, "note", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], EscrowActionDto.prototype, "carrier", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], EscrowActionDto.prototype, "trackingNo", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], EscrowActionDto.prototype, "evidence", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], EscrowActionDto.prototype, "disputeReason", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        'resolved_buyer',
        'resolved_seller',
        'split'
    ]),
    _ts_metadata("design:type", String)
], EscrowActionDto.prototype, "resolution", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Number)
], EscrowActionDto.prototype, "refundAmountAed", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], EscrowActionDto.prototype, "paymentRef", void 0);
function clientIp(req) {
    const xff = req.headers['x-forwarded-for'];
    if (typeof xff === 'string' && xff) return xff.split(',')[0].trim();
    return req.ip || req.socket?.remoteAddress || 'unknown';
}
let MarketController = class MarketController {
    // ---- 类目 ----
    async categories() {
        return this.categoriesService.listActive();
    }
    // ---- 供需信息 ----
    async listPosts(query) {
        return this.postsService.findPublicList({
            page: query.page ? parseInt(query.page, 10) : undefined,
            pageSize: query.pageSize ? parseInt(query.pageSize, 10) : undefined,
            type: query.type,
            categoryId: query.categoryId,
            status: query.status,
            search: query.search,
            originCity: query.originCity,
            escrowOnly: query.escrowOnly === 'true',
            sortBy: query.sortBy
        });
    }
    async getPost(id) {
        return this.postsService.getPublicOne(id);
    }
    async createPost(req, dto) {
        // 蜜罐：非空直接 200 静默丢弃，不写库、不暴露被识别
        if (dto.website && dto.website.trim() || dto.companyUrl && dto.companyUrl.trim()) {
            return {
                accepted: true,
                honeypot: true
            };
        }
        const ip = clientIp(req);
        const limit = this.postLimiter.check(`post:${ip}`);
        if (!limit.allowed) {
            throw new _common.HttpException({
                message: `发帖频率超限，请 ${Math.ceil((limit.resetAt - Date.now()) / 1000)} 秒后再试`,
                retryAfterSec: Math.ceil((limit.resetAt - Date.now()) / 1000)
            }, _common.HttpStatus.TOO_MANY_REQUESTS);
        }
        return this.postsService.create(dto, ip);
    }
    // ---- 报价 ----
    async listQuotes(postId) {
        if (!postId) throw new _common.BadRequestException('postId 不能为空');
        return this.quotesService.listByPost(postId, true);
    }
    async getQuote(id) {
        return this.quotesService.getOne(id);
    }
    async createQuote(dto) {
        return this.quotesService.create(dto);
    }
    // ---- 担保订单 ----
    async trackEscrow(orderNo, phone) {
        if (!orderNo || !phone) throw new _common.BadRequestException('订单号和手机号不能为空');
        return this.escrowService.track(orderNo, phone);
    }
    async createEscrow(dto) {
        return this.escrowService.createOrder(dto);
    }
    async getEscrow(no, phone) {
        if (!phone) throw new _common.BadRequestException('请提供手机号查询担保订单');
        return this.escrowService.track(no, phone);
    }
    async escrowAction(no, dto) {
        return this.escrowService.action(no, dto, false);
    }
    constructor(categoriesService, postsService, quotesService, escrowService){
        this.categoriesService = categoriesService;
        this.postsService = postsService;
        this.quotesService = quotesService;
        this.escrowService = escrowService;
        // 发帖限流：默认 3 次/小时/IP（内存计数）
        this.postLimiter = new _ratelimit.InMemoryRateLimiter(3, 60 * 60 * 1000);
    }
};
_ts_decorate([
    (0, _common.Get)('categories'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "categories", null);
_ts_decorate([
    (0, _common.Get)('posts'),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Record === "undefined" ? Object : Record
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "listPosts", null);
_ts_decorate([
    (0, _common.Get)('posts/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "getPost", null);
_ts_decorate([
    (0, _common.Post)('posts'),
    (0, _common.HttpCode)(200),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof CreatePostDto === "undefined" ? Object : CreatePostDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "createPost", null);
_ts_decorate([
    (0, _common.Get)('quotes'),
    _ts_param(0, (0, _common.Query)('postId')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "listQuotes", null);
_ts_decorate([
    (0, _common.Get)('quotes/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "getQuote", null);
_ts_decorate([
    (0, _common.Post)('quotes'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof CreateQuoteDto === "undefined" ? Object : CreateQuoteDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "createQuote", null);
_ts_decorate([
    (0, _common.Get)('escrow/track'),
    _ts_param(0, (0, _common.Query)('orderNo')),
    _ts_param(1, (0, _common.Query)('phone')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "trackEscrow", null);
_ts_decorate([
    (0, _common.Post)('escrow'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof CreateEscrowDto === "undefined" ? Object : CreateEscrowDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "createEscrow", null);
_ts_decorate([
    (0, _common.Get)('escrow/:no'),
    _ts_param(0, (0, _common.Param)('no')),
    _ts_param(1, (0, _common.Query)('phone')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "getEscrow", null);
_ts_decorate([
    (0, _common.Post)('escrow/:no/action'),
    _ts_param(0, (0, _common.Param)('no')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof EscrowActionDto === "undefined" ? Object : EscrowActionDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarketController.prototype, "escrowAction", null);
MarketController = _ts_decorate([
    (0, _common.Controller)('api/market'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _marketcategoriesservice.MarketCategoriesService === "undefined" ? Object : _marketcategoriesservice.MarketCategoriesService,
        typeof _marketpostsservice.MarketPostsService === "undefined" ? Object : _marketpostsservice.MarketPostsService,
        typeof _marketquotesservice.MarketQuotesService === "undefined" ? Object : _marketquotesservice.MarketQuotesService,
        typeof _escrowservice.EscrowService === "undefined" ? Object : _escrowservice.EscrowService
    ])
], MarketController);

//# sourceMappingURL=market.controller.js.map