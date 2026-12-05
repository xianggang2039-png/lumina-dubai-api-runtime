"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketPostsService", {
    enumerable: true,
    get: function() {
        return MarketPostsService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
const _phone = require("./phone");
const _otpservice = require("./otp.service");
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
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;
function normalizeTitle(t) {
    return String(t || '').trim().toLowerCase().replace(/\s+/g, ' ');
}
let MarketPostsService = class MarketPostsService {
    // ------------------------------------------------------------------ //
    // 公开列表（仅已发布且未过期）
    // ------------------------------------------------------------------ //
    async findPublicList(params) {
        return this.findList({
            ...params,
            includeAllStatuses: false
        });
    }
    async findAdminList(params) {
        return this.findList({
            ...params,
            includeAllStatuses: true
        });
    }
    async findList(params) {
        const page = Math.max(1, params.page ?? 1);
        const pageSize = Math.min(50, Math.max(1, params.pageSize ?? 12));
        const offset = (page - 1) * pageSize;
        const now = new Date();
        const conditions = [];
        if (params.includeAllStatuses) {
            if (params.status) conditions.push((0, _drizzleorm.eq)(_schema.marketPosts.status, params.status));
        } else {
            conditions.push((0, _drizzleorm.eq)(_schema.marketPosts.status, 'approved'));
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.sql)`${_schema.marketPosts.expiresAt} IS NULL`, (0, _drizzleorm.gte)(_schema.marketPosts.expiresAt, now)));
        }
        if (params.type) conditions.push((0, _drizzleorm.eq)(_schema.marketPosts.type, params.type));
        if (params.categoryId) conditions.push((0, _drizzleorm.eq)(_schema.marketPosts.categoryId, params.categoryId));
        if (params.originCity) conditions.push((0, _drizzleorm.eq)(_schema.marketPosts.originCity, params.originCity));
        if (params.escrowOnly) conditions.push((0, _drizzleorm.eq)(_schema.marketPosts.isEscrowEligible, true));
        if (params.search) {
            const q = `%${params.search.toLowerCase()}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.marketPosts.titleZh, q), (0, _drizzleorm.ilike)(_schema.marketPosts.titleEn, q), (0, _drizzleorm.ilike)(_schema.marketPosts.titleAr, q), (0, _drizzleorm.ilike)(_schema.marketPosts.summaryZh, q), (0, _drizzleorm.ilike)(_schema.marketPosts.descriptionZh, q)));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.marketPosts).where(whereClause);
        // 管理端：pending 队列优先；公开端按创建时间/排序字段
        const pendingFirst = params.includeAllStatuses ? [
            (0, _drizzleorm.sql)`CASE WHEN ${_schema.marketPosts.status} = 'pending' THEN 0 ELSE 1 END`
        ] : [];
        let orderBy = [
            ...pendingFirst,
            (0, _drizzleorm.desc)(_schema.marketPosts.createdAt)
        ];
        if (params.sortBy === 'price_asc') orderBy = [
            ...pendingFirst,
            (0, _drizzleorm.asc)(_schema.marketPosts.priceMinAed),
            (0, _drizzleorm.desc)(_schema.marketPosts.createdAt)
        ];
        else if (params.sortBy === 'price_desc') orderBy = [
            ...pendingFirst,
            (0, _drizzleorm.desc)(_schema.marketPosts.priceMaxAed),
            (0, _drizzleorm.desc)(_schema.marketPosts.createdAt)
        ];
        else if (params.sortBy === 'moq_asc') orderBy = [
            ...pendingFirst,
            (0, _drizzleorm.asc)(_schema.marketPosts.moq),
            (0, _drizzleorm.desc)(_schema.marketPosts.createdAt)
        ];
        const rows = await this.db.select({
            id: _schema.marketPosts.id,
            postNo: _schema.marketPosts.postNo,
            type: _schema.marketPosts.type,
            status: _schema.marketPosts.status,
            categoryId: _schema.marketPosts.categoryId,
            categoryNameEn: _schema.marketCategories.nameEn,
            categoryNameZh: _schema.marketCategories.nameZh,
            categoryNameAr: _schema.marketCategories.nameAr,
            titleEn: _schema.marketPosts.titleEn,
            titleZh: _schema.marketPosts.titleZh,
            titleAr: _schema.marketPosts.titleAr,
            summaryEn: _schema.marketPosts.summaryEn,
            summaryZh: _schema.marketPosts.summaryZh,
            summaryAr: _schema.marketPosts.summaryAr,
            descriptionEn: _schema.marketPosts.descriptionEn,
            descriptionZh: _schema.marketPosts.descriptionZh,
            descriptionAr: _schema.marketPosts.descriptionAr,
            moq: _schema.marketPosts.moq,
            unit: _schema.marketPosts.unit,
            priceCny: _schema.marketPosts.priceCny,
            priceMinAed: _schema.marketPosts.priceMinAed,
            priceMaxAed: _schema.marketPosts.priceMaxAed,
            sampleAvailable: _schema.marketPosts.sampleAvailable,
            leadTimeDays: _schema.marketPosts.leadTimeDays,
            originCity: _schema.marketPosts.originCity,
            targetQty: _schema.marketPosts.targetQty,
            targetBudgetAed: _schema.marketPosts.targetBudgetAed,
            targetDeliveryDate: _schema.marketPosts.targetDeliveryDate,
            images: _schema.marketPosts.images,
            tags: _schema.marketPosts.tags,
            isEscrowEligible: _schema.marketPosts.isEscrowEligible,
            commissionRateBps: _schema.marketPosts.commissionRateBps,
            contactName: _schema.marketPosts.contactName,
            contactPhone: _schema.marketPosts.contactPhone,
            contactWhatsapp: _schema.marketPosts.contactWhatsapp,
            contactWechat: _schema.marketPosts.contactWechat,
            companyName: _schema.marketPosts.companyName,
            phoneVerified: _schema.marketPosts.phoneVerified,
            viewCount: _schema.marketPosts.viewCount,
            quoteCount: _schema.marketPosts.quoteCount,
            submittedIp: _schema.marketPosts.submittedIp,
            createdAt: _schema.marketPosts.createdAt,
            updatedAt: _schema.marketPosts.updatedAt,
            publishedAt: _schema.marketPosts.publishedAt,
            expiresAt: _schema.marketPosts.expiresAt,
            rejectReason: _schema.marketPosts.rejectReason
        }).from(_schema.marketPosts).leftJoin(_schema.marketCategories, (0, _drizzleorm.eq)(_schema.marketPosts.categoryId, _schema.marketCategories.id)).where(whereClause).orderBy(...orderBy).limit(pageSize).offset(offset);
        const items = rows.map((r)=>this.mapRow(r));
        // facets：类目 / 货源地
        const facetRows = await this.db.select({
            categoryId: _schema.marketPosts.categoryId,
            originCity: _schema.marketPosts.originCity
        }).from(_schema.marketPosts).where(whereClause);
        const categoryMap = new Map();
        const originMap = new Map();
        for (const f of facetRows){
            if (f.categoryId) categoryMap.set(f.categoryId, (categoryMap.get(f.categoryId) || 0) + 1);
            if (f.originCity) originMap.set(f.originCity, (originMap.get(f.originCity) || 0) + 1);
        }
        return {
            items,
            total: Number(total),
            page,
            pageSize,
            facets: {
                categories: [
                    ...categoryMap.entries()
                ].map(([key, count])=>({
                        key,
                        label: key,
                        count
                    })),
                origins: [
                    ...originMap.entries()
                ].map(([key, count])=>({
                        key,
                        label: key,
                        count
                    }))
            }
        };
    }
    async getPublicOne(id) {
        const rows = await this.db.select({
            id: _schema.marketPosts.id,
            postNo: _schema.marketPosts.postNo,
            type: _schema.marketPosts.type,
            status: _schema.marketPosts.status,
            categoryId: _schema.marketPosts.categoryId,
            categoryNameEn: _schema.marketCategories.nameEn,
            categoryNameZh: _schema.marketCategories.nameZh,
            categoryNameAr: _schema.marketCategories.nameAr,
            titleEn: _schema.marketPosts.titleEn,
            titleZh: _schema.marketPosts.titleZh,
            titleAr: _schema.marketPosts.titleAr,
            summaryEn: _schema.marketPosts.summaryEn,
            summaryZh: _schema.marketPosts.summaryZh,
            summaryAr: _schema.marketPosts.summaryAr,
            descriptionEn: _schema.marketPosts.descriptionEn,
            descriptionZh: _schema.marketPosts.descriptionZh,
            descriptionAr: _schema.marketPosts.descriptionAr,
            moq: _schema.marketPosts.moq,
            unit: _schema.marketPosts.unit,
            priceCny: _schema.marketPosts.priceCny,
            priceMinAed: _schema.marketPosts.priceMinAed,
            priceMaxAed: _schema.marketPosts.priceMaxAed,
            sampleAvailable: _schema.marketPosts.sampleAvailable,
            leadTimeDays: _schema.marketPosts.leadTimeDays,
            originCity: _schema.marketPosts.originCity,
            targetQty: _schema.marketPosts.targetQty,
            targetBudgetAed: _schema.marketPosts.targetBudgetAed,
            targetDeliveryDate: _schema.marketPosts.targetDeliveryDate,
            images: _schema.marketPosts.images,
            tags: _schema.marketPosts.tags,
            isEscrowEligible: _schema.marketPosts.isEscrowEligible,
            commissionRateBps: _schema.marketPosts.commissionRateBps,
            contactName: _schema.marketPosts.contactName,
            contactPhone: _schema.marketPosts.contactPhone,
            contactWhatsapp: _schema.marketPosts.contactWhatsapp,
            contactWechat: _schema.marketPosts.contactWechat,
            companyName: _schema.marketPosts.companyName,
            phoneVerified: _schema.marketPosts.phoneVerified,
            viewCount: _schema.marketPosts.viewCount,
            quoteCount: _schema.marketPosts.quoteCount,
            submittedIp: _schema.marketPosts.submittedIp,
            createdAt: _schema.marketPosts.createdAt,
            updatedAt: _schema.marketPosts.updatedAt,
            publishedAt: _schema.marketPosts.publishedAt,
            expiresAt: _schema.marketPosts.expiresAt,
            rejectReason: _schema.marketPosts.rejectReason
        }).from(_schema.marketPosts).leftJoin(_schema.marketCategories, (0, _drizzleorm.eq)(_schema.marketPosts.categoryId, _schema.marketCategories.id)).where((0, _drizzleorm.eq)(_schema.marketPosts.id, id)).limit(1);
        if (rows.length === 0) throw new _common.NotFoundException('信息不存在');
        const row = rows[0];
        if (row.status !== 'approved') throw new _common.NotFoundException('信息不存在或未发布');
        if (row.expiresAt && row.expiresAt.getTime() < Date.now()) {
            throw new _common.NotFoundException('信息已过期');
        }
        // 浏览数 +1（异步落库，不阻塞响应）
        this.db.update(_schema.marketPosts).set({
            viewCount: row.viewCount + 1
        }).where((0, _drizzleorm.eq)(_schema.marketPosts.id, row.id)).catch(()=>undefined);
        return this.mapRow(row);
    }
    async getAdminOne(id) {
        const rows = await this.db.select().from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.id, id)).limit(1);
        if (rows.length === 0) throw new _common.NotFoundException('信息不存在');
        return this.mapRow(rows[0]);
    }
    async create(dto, submittedIp) {
        const type = dto.type === 'demand' ? 'demand' : 'supply';
        const titleZh = (dto.titleZh || '').trim();
        if (!titleZh) throw new _common.BadRequestException('标题（中文）不能为空');
        const contactPhone = (0, _phone.normalizePhone)(dto.contactPhone);
        if (!contactPhone) throw new _common.BadRequestException('联系手机号格式不正确');
        if (!dto.contactName?.trim()) throw new _common.BadRequestException('联系人姓名不能为空');
        // verifyToken 可选：有效则标记 phoneVerified=true
        let phoneVerified = false;
        const tokenClaims = this.otpService.verifyVerifyToken(dto.verifyToken);
        if (tokenClaims && tokenClaims.phone === contactPhone) phoneVerified = true;
        // 同手机号 10 分钟内同标题判重
        const duplicateCutoff = new Date(Date.now() - DUPLICATE_WINDOW_MS);
        const dupRows = await this.db.select({
            id: _schema.marketPosts.id,
            titleZh: _schema.marketPosts.titleZh,
            status: _schema.marketPosts.status,
            createdAt: _schema.marketPosts.createdAt
        }).from(_schema.marketPosts).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marketPosts.contactPhone, contactPhone), (0, _drizzleorm.gte)(_schema.marketPosts.createdAt, duplicateCutoff))).limit(20);
        const dup = dupRows.find((r)=>normalizeTitle(r.titleZh) === normalizeTitle(titleZh) && r.status !== 'rejected');
        if (dup) throw new _common.ConflictException('10 分钟内已提交过相同标题的信息，请勿重复发布');
        const postNo = await this.nextPostNo(type);
        const titleEn = (dto.titleEn || '').trim() || titleZh;
        const titleAr = (dto.titleAr || '').trim() || titleZh;
        const inserted = await this.db.insert(_schema.marketPosts).values({
            postNo,
            type,
            status: 'pending',
            categoryId: dto.categoryId ?? null,
            titleEn,
            titleZh,
            titleAr,
            summaryEn: dto.summaryEn ?? null,
            summaryZh: dto.summaryZh ?? null,
            summaryAr: dto.summaryAr ?? null,
            descriptionEn: dto.descriptionEn ?? null,
            descriptionZh: dto.descriptionZh ?? null,
            descriptionAr: dto.descriptionAr ?? null,
            moq: dto.moq ?? null,
            unit: dto.unit ?? null,
            priceCny: dto.priceCny != null ? String(dto.priceCny) : null,
            priceMinAed: dto.priceMinAed != null ? String(dto.priceMinAed) : null,
            priceMaxAed: dto.priceMaxAed != null ? String(dto.priceMaxAed) : null,
            sampleAvailable: dto.sampleAvailable ?? false,
            leadTimeDays: dto.leadTimeDays ?? null,
            originCity: dto.originCity ?? null,
            targetQty: dto.targetQty ?? null,
            targetBudgetAed: dto.targetBudgetAed != null ? String(dto.targetBudgetAed) : null,
            targetDeliveryDate: dto.targetDeliveryDate ?? null,
            images: dto.images ?? [],
            tags: dto.tags ?? [],
            isEscrowEligible: dto.isEscrowEligible ?? false,
            commissionRateBps: _marketplaceinterface.DEFAULT_COMMISSION_RATE_BPS,
            contactName: dto.contactName.trim(),
            contactPhone,
            contactWhatsapp: dto.contactWhatsapp ?? null,
            contactWechat: dto.contactWechat ?? null,
            companyName: dto.companyName ?? null,
            phoneVerified,
            submittedIp
        }).returning();
        return this.mapRow(inserted[0]);
    }
    // ------------------------------------------------------------------ //
    // 管理端
    // ------------------------------------------------------------------ //
    async approve(id, dto) {
        const existing = await this.db.select().from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.id, id)).limit(1);
        if (existing.length === 0) throw new _common.NotFoundException('信息不存在');
        const rateBps = Math.min(_marketplaceinterface.MAX_COMMISSION_RATE_BPS, Math.max(_marketplaceinterface.MIN_COMMISSION_RATE_BPS, Math.trunc(Number(dto.commissionRateBps) || _marketplaceinterface.DEFAULT_COMMISSION_RATE_BPS)));
        const now = new Date();
        const expiresAt = new Date(now.getTime() + _marketplaceinterface.DEFAULT_POST_TTL_DAYS * 24 * 60 * 60 * 1000);
        const patch = {
            status: 'approved',
            publishedAt: now,
            expiresAt,
            commissionRateBps: rateBps,
            rejectReason: null
        };
        if (dto.titleZh !== undefined) patch.titleZh = dto.titleZh;
        if (dto.titleEn !== undefined) patch.titleEn = dto.titleEn;
        if (dto.titleAr !== undefined) patch.titleAr = dto.titleAr;
        const updated = await this.db.update(_schema.marketPosts).set(patch).where((0, _drizzleorm.eq)(_schema.marketPosts.id, id)).returning();
        return this.mapRow(updated[0]);
    }
    async reject(id, reason) {
        const reasonText = (reason || '').trim();
        if (!reasonText) throw new _common.BadRequestException('驳回原因不能为空');
        const existing = await this.db.select().from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.id, id)).limit(1);
        if (existing.length === 0) throw new _common.NotFoundException('信息不存在');
        const updated = await this.db.update(_schema.marketPosts).set({
            status: 'rejected',
            rejectReason: reasonText
        }).where((0, _drizzleorm.eq)(_schema.marketPosts.id, id)).returning();
        return this.mapRow(updated[0]);
    }
    async update(id, dto) {
        const existing = await this.db.select().from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.id, id)).limit(1);
        if (existing.length === 0) throw new _common.NotFoundException('信息不存在');
        const patch = {};
        if (dto.status !== undefined) patch.status = dto.status;
        if (dto.commissionRateBps !== undefined) {
            patch.commissionRateBps = Math.min(_marketplaceinterface.MAX_COMMISSION_RATE_BPS, Math.max(_marketplaceinterface.MIN_COMMISSION_RATE_BPS, Math.trunc(Number(dto.commissionRateBps))));
        }
        if (dto.isEscrowEligible !== undefined) patch.isEscrowEligible = dto.isEscrowEligible;
        if (dto.titleZh !== undefined) patch.titleZh = dto.titleZh;
        if (dto.titleEn !== undefined) patch.titleEn = dto.titleEn;
        if (dto.titleAr !== undefined) patch.titleAr = dto.titleAr;
        if (dto.expiresAt !== undefined) patch.expiresAt = dto.expiresAt ? new Date(dto.expiresAt) : null;
        const updated = await this.db.update(_schema.marketPosts).set(patch).where((0, _drizzleorm.eq)(_schema.marketPosts.id, id)).returning();
        return this.mapRow(updated[0]);
    }
    // ------------------------------------------------------------------ //
    async nextPostNo(type) {
        const prefix = type === 'demand' ? 'D' : 'S';
        const year = new Date().getFullYear();
        const likePrefix = `${prefix}-${year}-`;
        const rows = await this.db.select({
            postNo: _schema.marketPosts.postNo
        }).from(_schema.marketPosts).where((0, _drizzleorm.sql)`${_schema.marketPosts.postNo} LIKE ${likePrefix + '%'}`).limit(500);
        let maxSeq = 0;
        for (const r of rows){
            const m = /-(\d+)$/.exec(r.postNo);
            if (m) maxSeq = Math.max(maxSeq, parseInt(m[1], 10));
        }
        const seq = String(maxSeq + 1).padStart(4, '0');
        return `${prefix}-${year}-${seq}`;
    }
    mapRow(row) {
        return {
            id: row.id,
            postNo: row.postNo,
            type: row.type,
            status: row.status,
            categoryId: row.categoryId ?? null,
            categoryNameEn: row.categoryNameEn ?? null,
            categoryNameZh: row.categoryNameZh ?? null,
            categoryNameAr: row.categoryNameAr ?? null,
            titleEn: row.titleEn ?? '',
            titleZh: row.titleZh,
            titleAr: row.titleAr ?? '',
            summaryEn: row.summaryEn ?? null,
            summaryZh: row.summaryZh ?? null,
            summaryAr: row.summaryAr ?? null,
            descriptionEn: row.descriptionEn ?? null,
            descriptionZh: row.descriptionZh ?? null,
            descriptionAr: row.descriptionAr ?? null,
            moq: row.moq ?? null,
            unit: row.unit ?? null,
            priceCny: row.priceCny != null ? String(row.priceCny) : null,
            priceMinAed: row.priceMinAed != null ? String(row.priceMinAed) : null,
            priceMaxAed: row.priceMaxAed != null ? String(row.priceMaxAed) : null,
            sampleAvailable: Boolean(row.sampleAvailable),
            leadTimeDays: row.leadTimeDays ?? null,
            originCity: row.originCity ?? null,
            targetQty: row.targetQty ?? null,
            targetBudgetAed: row.targetBudgetAed != null ? String(row.targetBudgetAed) : null,
            targetDeliveryDate: row.targetDeliveryDate ?? null,
            images: row.images ?? [],
            tags: row.tags ?? [],
            isEscrowEligible: Boolean(row.isEscrowEligible),
            commissionRateBps: row.commissionRateBps ?? _marketplaceinterface.DEFAULT_COMMISSION_RATE_BPS,
            contactName: row.contactName ?? '',
            contactPhone: row.contactPhone,
            contactWhatsapp: row.contactWhatsapp ?? null,
            contactWechat: row.contactWechat ?? null,
            companyName: row.companyName ?? null,
            phoneVerified: Boolean(row.phoneVerified),
            viewCount: row.viewCount ?? 0,
            quoteCount: row.quoteCount ?? 0,
            createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : String(row.createdAt),
            updatedAt: row.updatedAt instanceof Date ? row.updatedAt.toISOString() : String(row.updatedAt),
            publishedAt: row.publishedAt ? row.publishedAt instanceof Date ? row.publishedAt.toISOString() : String(row.publishedAt) : null,
            expiresAt: row.expiresAt ? row.expiresAt instanceof Date ? row.expiresAt.toISOString() : String(row.expiresAt) : null,
            rejectReason: row.rejectReason ?? null,
            submittedIp: row.submittedIp ?? null
        };
    }
    constructor(db, otpService){
        this.db = db;
        this.otpService = otpService;
        this.logger = new _common.Logger(MarketPostsService.name);
    }
};
MarketPostsService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase,
        typeof _otpservice.OtpService === "undefined" ? Object : _otpservice.OtpService
    ])
], MarketPostsService);

//# sourceMappingURL=market-posts.service.js.map