"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketQuotesService", {
    enumerable: true,
    get: function() {
        return MarketQuotesService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
const _phone = require("./phone");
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
let MarketQuotesService = class MarketQuotesService {
    async listByPost(postId, onlyAccepted = true) {
        const rows = await this.db.select({
            id: _schema.marketQuotes.id,
            quoteNo: _schema.marketQuotes.quoteNo,
            postId: _schema.marketQuotes.postId,
            postNo: _schema.marketPosts.postNo,
            postTitleEn: _schema.marketPosts.titleEn,
            postTitleZh: _schema.marketPosts.titleZh,
            postTitleAr: _schema.marketPosts.titleAr,
            supplierName: _schema.marketQuotes.supplierName,
            supplierPhone: _schema.marketQuotes.supplierPhone,
            supplierWhatsapp: _schema.marketQuotes.supplierWhatsapp,
            unitPriceAed: _schema.marketQuotes.unitPriceAed,
            moq: _schema.marketQuotes.moq,
            leadTimeDays: _schema.marketQuotes.leadTimeDays,
            message: _schema.marketQuotes.message,
            status: _schema.marketQuotes.status,
            escrowOrderNo: _schema.marketQuotes.escrowOrderNo,
            createdAt: _schema.marketQuotes.createdAt
        }).from(_schema.marketQuotes).leftJoin(_schema.marketPosts, (0, _drizzleorm.eq)(_schema.marketQuotes.postId, _schema.marketPosts.id)).where((0, _drizzleorm.eq)(_schema.marketQuotes.postId, postId)).orderBy((0, _drizzleorm.desc)(_schema.marketQuotes.createdAt));
        const filtered = onlyAccepted ? rows.filter((r)=>r.status === 'accepted') : rows;
        return filtered.map((r)=>this.mapRow(r));
    }
    async getOne(id) {
        const rows = await this.db.select({
            id: _schema.marketQuotes.id,
            quoteNo: _schema.marketQuotes.quoteNo,
            postId: _schema.marketQuotes.postId,
            postNo: _schema.marketPosts.postNo,
            postTitleEn: _schema.marketPosts.titleEn,
            postTitleZh: _schema.marketPosts.titleZh,
            postTitleAr: _schema.marketPosts.titleAr,
            supplierName: _schema.marketQuotes.supplierName,
            supplierPhone: _schema.marketQuotes.supplierPhone,
            supplierWhatsapp: _schema.marketQuotes.supplierWhatsapp,
            unitPriceAed: _schema.marketQuotes.unitPriceAed,
            moq: _schema.marketQuotes.moq,
            leadTimeDays: _schema.marketQuotes.leadTimeDays,
            message: _schema.marketQuotes.message,
            status: _schema.marketQuotes.status,
            escrowOrderNo: _schema.marketQuotes.escrowOrderNo,
            createdAt: _schema.marketQuotes.createdAt
        }).from(_schema.marketQuotes).leftJoin(_schema.marketPosts, (0, _drizzleorm.eq)(_schema.marketQuotes.postId, _schema.marketPosts.id)).where((0, _drizzleorm.eq)(_schema.marketQuotes.id, id)).limit(1);
        if (rows.length === 0) throw new _common.NotFoundException('报价不存在');
        return this.mapRow(rows[0]);
    }
    async create(dto) {
        const postRows = await this.db.select({
            id: _schema.marketPosts.id,
            postNo: _schema.marketPosts.postNo,
            status: _schema.marketPosts.status,
            titleZh: _schema.marketPosts.titleZh
        }).from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.id, dto.postId)).limit(1);
        if (postRows.length === 0) throw new _common.NotFoundException('信息不存在');
        if (postRows[0].status !== 'approved') throw new _common.BadRequestException('该信息尚未发布，暂不可报价');
        const supplierPhone = (0, _phone.normalizePhone)(dto.supplierPhone);
        if (!supplierPhone) throw new _common.BadRequestException('报价手机号格式不正确');
        if (!dto.supplierName?.trim()) throw new _common.BadRequestException('报价方名称不能为空');
        if (dto.unitPriceAed == null || Number(dto.unitPriceAed) < 0) throw new _common.BadRequestException('报价金额无效');
        const tokenClaims = this.otpService.verifyVerifyToken(dto.verifyToken);
        // 报价不强制验证；带有效 token 且号码一致时仅作记录，不改变报价状态
        const quoteNo = await this.nextQuoteNo();
        const inserted = await this.db.insert(_schema.marketQuotes).values({
            quoteNo,
            postId: dto.postId,
            supplierName: dto.supplierName.trim(),
            supplierPhone,
            supplierWhatsapp: dto.supplierWhatsapp ?? null,
            unitPriceAed: String(dto.unitPriceAed),
            moq: dto.moq ?? null,
            leadTimeDays: dto.leadTimeDays ?? null,
            message: dto.message ?? null,
            status: 'pending'
        }).returning();
        // 帖子报价数 +1
        this.db.update(_schema.marketPosts).set({
            quoteCount: (0, _drizzleorm.sql)`${_schema.marketPosts.quoteCount} + 1`
        }).where((0, _drizzleorm.eq)(_schema.marketPosts.id, dto.postId)).catch(()=>undefined);
        return this.mapRow({
            ...inserted[0],
            postNo: postRows[0].postNo,
            postTitleZh: postRows[0].titleZh
        });
    }
    /** 管理端报价队列（pending 优先），可按状态过滤 */ async adminList(status) {
        const conditions = [];
        if (status) conditions.push((0, _drizzleorm.eq)(_schema.marketQuotes.status, status));
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const rows = await this.db.select({
            id: _schema.marketQuotes.id,
            quoteNo: _schema.marketQuotes.quoteNo,
            postId: _schema.marketQuotes.postId,
            postNo: _schema.marketPosts.postNo,
            postTitleEn: _schema.marketPosts.titleEn,
            postTitleZh: _schema.marketPosts.titleZh,
            postTitleAr: _schema.marketPosts.titleAr,
            supplierName: _schema.marketQuotes.supplierName,
            supplierPhone: _schema.marketQuotes.supplierPhone,
            supplierWhatsapp: _schema.marketQuotes.supplierWhatsapp,
            unitPriceAed: _schema.marketQuotes.unitPriceAed,
            moq: _schema.marketQuotes.moq,
            leadTimeDays: _schema.marketQuotes.leadTimeDays,
            message: _schema.marketQuotes.message,
            status: _schema.marketQuotes.status,
            escrowOrderNo: _schema.marketQuotes.escrowOrderNo,
            createdAt: _schema.marketQuotes.createdAt
        }).from(_schema.marketQuotes).leftJoin(_schema.marketPosts, (0, _drizzleorm.eq)(_schema.marketQuotes.postId, _schema.marketPosts.id)).where(whereClause).orderBy((0, _drizzleorm.sql)`CASE WHEN ${_schema.marketQuotes.status} = 'pending' THEN 0 ELSE 1 END`, (0, _drizzleorm.desc)(_schema.marketQuotes.createdAt)).limit(200);
        return rows.map((r)=>this.mapRow(r));
    }
    /** 管理端审核报价：accepted / rejected */ async setStatus(id, status) {
        const existing = await this.db.select().from(_schema.marketQuotes).where((0, _drizzleorm.eq)(_schema.marketQuotes.id, id)).limit(1);
        if (existing.length === 0) throw new _common.NotFoundException('报价不存在');
        const updated = await this.db.update(_schema.marketQuotes).set({
            status
        }).where((0, _drizzleorm.eq)(_schema.marketQuotes.id, id)).returning();
        return this.mapRow(updated[0]);
    }
    async nextQuoteNo() {
        const year = new Date().getFullYear();
        const likePrefix = `Q-${year}-`;
        const rows = await this.db.select({
            quoteNo: _schema.marketQuotes.quoteNo
        }).from(_schema.marketQuotes).where((0, _drizzleorm.sql)`${_schema.marketQuotes.quoteNo} LIKE ${likePrefix + '%'}`).limit(500);
        let maxSeq = 0;
        for (const r of rows){
            const m = /-(\d+)$/.exec(r.quoteNo);
            if (m) maxSeq = Math.max(maxSeq, parseInt(m[1], 10));
        }
        return `Q-${year}-${String(maxSeq + 1).padStart(4, '0')}`;
    }
    mapRow(row) {
        return {
            id: row.id,
            quoteNo: row.quoteNo,
            postId: row.postId,
            postNo: row.postNo ?? undefined,
            postTitleEn: row.postTitleEn ?? undefined,
            postTitleZh: row.postTitleZh ?? undefined,
            postTitleAr: row.postTitleAr ?? undefined,
            supplierName: row.supplierName,
            supplierPhone: row.supplierPhone,
            supplierWhatsapp: row.supplierWhatsapp ?? null,
            unitPriceAed: String(row.unitPriceAed),
            moq: row.moq ?? null,
            leadTimeDays: row.leadTimeDays ?? null,
            message: row.message ?? null,
            status: row.status,
            escrowOrderNo: row.escrowOrderNo ?? null,
            createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : String(row.createdAt)
        };
    }
    constructor(db, otpService){
        this.db = db;
        this.otpService = otpService;
    }
};
MarketQuotesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase,
        typeof _otpservice.OtpService === "undefined" ? Object : _otpservice.OtpService
    ])
], MarketQuotesService);

//# sourceMappingURL=market-quotes.service.js.map