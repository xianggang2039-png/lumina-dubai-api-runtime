"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EscrowService", {
    enumerable: true,
    get: function() {
        return EscrowService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
const _phone = require("./phone");
const _money = require("./money");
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
const PAY_BASE = process.env.PAY_BASE_URL || 'https://pay.sonikaco.com';
function paymentRequired(message) {
    throw new _common.HttpException(message, _common.HttpStatus.PAYMENT_REQUIRED);
}
let EscrowService = class EscrowService {
    // ------------------------------------------------------------------ //
    // 创建担保单
    // ------------------------------------------------------------------ //
    async createOrder(dto) {
        const buyerPhone = (0, _phone.normalizePhone)(dto.buyerPhone);
        const sellerPhone = (0, _phone.normalizePhone)(dto.sellerPhone);
        if (!buyerPhone) throw new _common.BadRequestException('买家手机号格式不正确');
        if (!sellerPhone) throw new _common.BadRequestException('卖家手机号格式不正确');
        if (!dto.buyerName?.trim()) throw new _common.BadRequestException('买家姓名不能为空');
        if (!dto.sellerName?.trim()) throw new _common.BadRequestException('卖家姓名不能为空');
        if (!dto.goodsTitleZh?.trim()) throw new _common.BadRequestException('商品名称不能为空');
        const quantity = Math.trunc(Number(dto.quantity));
        if (!Number.isFinite(quantity) || quantity < 1) throw new _common.BadRequestException('数量至少为 1');
        if (dto.unitPriceAed == null || !Number.isFinite(Number(dto.unitPriceAed)) || Number(dto.unitPriceAed) < 0) {
            throw new _common.BadRequestException('单价无效');
        }
        const rateBps = (0, _money.clampCommissionBps)(dto.commissionRateBps);
        const inspectionDays = Math.trunc(Number(dto.inspectionDays) || _marketplaceinterface.DEFAULT_INSPECTION_DAYS);
        // 货款 = 单价 × 数量（按分整数运算）
        const unitCents = (0, _money.aedToCents)(dto.unitPriceAed);
        const goodsCents = unitCents * quantity;
        const money = (0, _money.computeEscrowMoney)((0, _money.centsToAed)(goodsCents), dto.shippingFeeAed ?? 0, dto.escrowFeeAed ?? 0, rateBps);
        const orderNo = await this.nextOrderNo();
        // 关联帖子 / 报价
        let postId = dto.postId ?? null;
        let postNo = null;
        if (postId) {
            const postRows = await this.db.select({
                id: _schema.marketPosts.id,
                postNo: _schema.marketPosts.postNo
            }).from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.id, postId)).limit(1);
            if (postRows.length > 0) postNo = postRows[0].postNo;
            else postId = null;
        }
        const inserted = await this.db.insert(_schema.escrowOrders).values({
            orderNo,
            postId,
            postNo,
            type: dto.type === 'demand' ? 'demand' : 'supply',
            buyerName: dto.buyerName.trim(),
            buyerPhone,
            buyerWhatsapp: dto.buyerWhatsapp ?? null,
            sellerName: dto.sellerName.trim(),
            sellerPhone,
            sellerCompany: dto.sellerCompany ?? null,
            goodsTitleZh: dto.goodsTitleZh.trim(),
            goodsTitleEn: dto.goodsTitleEn ?? null,
            goodsTitleAr: dto.goodsTitleAr ?? null,
            quantity,
            unit: dto.unit ?? null,
            unitPriceAed: (0, _money.centsToAed)(unitCents),
            goodsAmountAed: money.goodsAmountAed,
            shippingFeeAed: money.shippingFeeAed,
            escrowFeeAed: money.escrowFeeAed,
            escrowAmountAed: money.escrowAmountAed,
            commissionRateBps: rateBps,
            commissionAed: money.commissionAed,
            sellerPayoutAed: money.sellerPayoutAed,
            status: 'awaiting_payment',
            paymentStatus: 'unpaid',
            inspectionDays
        }).returning();
        const order = inserted[0];
        // 报价单关联
        if (dto.quoteId) {
            await this.db.update(_schema.marketQuotes).set({
                escrowOrderNo: orderNo
            }).where((0, _drizzleorm.eq)(_schema.marketQuotes.id, dto.quoteId)).catch(()=>undefined);
        }
        await this.writeEvent(order.id, 'created', 'system', '担保订单已创建');
        await this.writeEvent(order.id, 'awaiting_payment', 'system', '等待买家托管货款');
        return this.getByNo(orderNo);
    }
    // ------------------------------------------------------------------ //
    // 免登录查询：订单号 + 手机号
    // ------------------------------------------------------------------ //
    async track(orderNo, phone) {
        const order = await this.getByNo(orderNo);
        const norm = (0, _phone.normalizePhone)(phone);
        if (!(0, _phone.samePhone)(order.buyerPhone, norm) && !(0, _phone.samePhone)(order.sellerPhone, norm)) {
            throw new _common.ForbiddenException('手机号与该订单不匹配');
        }
        return order;
    }
    async getByNo(orderNo) {
        const rows = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.orderNo, orderNo)).limit(1);
        if (rows.length === 0) throw new _common.NotFoundException('担保订单不存在');
        await this.ensureAutoRelease(rows[0].id);
        const refreshed = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.orderNo, orderNo)).limit(1);
        return this.mapOrder(refreshed[0]);
    }
    // ------------------------------------------------------------------ //
    // 动作（状态机强校验）
    // ------------------------------------------------------------------ //
    async action(orderNo, dto, adminBypass = false) {
        const rows = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.orderNo, orderNo)).limit(1);
        if (rows.length === 0) throw new _common.NotFoundException('担保订单不存在');
        let order = rows[0];
        await this.ensureAutoRelease(order.id);
        const refreshed = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id)).limit(1);
        order = refreshed[0];
        const actorPhone = (0, _phone.normalizePhone)(dto.actorPhone);
        const isBuyer = (0, _phone.samePhone)(order.buyerPhone, actorPhone);
        const isSeller = (0, _phone.samePhone)(order.sellerPhone, actorPhone);
        if (!adminBypass && !isBuyer && !isSeller) {
            throw new _common.ForbiddenException('操作手机号与订单买家/卖家不匹配');
        }
        const actor = adminBypass ? 'platform' : isBuyer ? 'buyer' : 'seller';
        const target = this.actionToStatus(dto.action);
        const current = order.status;
        if (!_marketplaceinterface.ESCROW_FLOW[current].includes(target)) {
            throw new _common.ConflictException({
                message: `当前状态「${current}」不允许迁移到「${target}」`,
                currentStatus: current,
                allowedNext: _marketplaceinterface.ESCROW_FLOW[current]
            });
        }
        switch(dto.action){
            case 'pay':
                await this.handlePay(order, dto.paymentRef ?? null, actor);
                break;
            case 'mark_shipped':
                await this.db.update(_schema.escrowOrders).set({
                    carrier: dto.carrier ?? order.carrier,
                    trackingNo: dto.trackingNo ?? order.trackingNo,
                    status: target
                }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id));
                await this.writeEvent(order.id, target, actor, dto.note || '供应商已发货');
                break;
            case 'mark_in_transit':
                await this.db.update(_schema.escrowOrders).set({
                    status: target
                }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id));
                await this.writeEvent(order.id, target, actor, dto.note || '包裹运输中');
                break;
            case 'mark_delivered':
                {
                    const autoReleaseAt = new Date(Date.now() + order.inspectionDays * 24 * 60 * 60 * 1000);
                    await this.db.update(_schema.escrowOrders).set({
                        status: target,
                        autoReleaseAt
                    }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id));
                    await this.writeEvent(order.id, target, actor, dto.note || '已送达，进入验货期');
                    break;
                }
            case 'confirm':
                // buyer_confirmed → 随即扣佣放款
                await this.db.update(_schema.escrowOrders).set({
                    status: 'buyer_confirmed'
                }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id));
                await this.writeEvent(order.id, 'buyer_confirmed', actor, dto.note || '买家已确认收货');
                await this.releaseFunds(order.id, 'buyer_confirmed', actor, dto.note);
                break;
            case 'open_dispute':
                await this.openDispute(order, dto, actor);
                break;
            case 'resolve_dispute':
                await this.resolveDispute(order, dto, adminBypass);
                break;
            case 'cancel':
                await this.db.update(_schema.escrowOrders).set({
                    status: 'cancelled',
                    paymentStatus: order.paymentStatus === 'held' ? 'refunded' : order.paymentStatus,
                    refundedAt: order.paymentStatus === 'held' ? new Date() : order.refundedAt
                }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id));
                await this.writeEvent(order.id, 'cancelled', actor, dto.note || '订单已取消');
                break;
            default:
                throw new _common.BadRequestException('未知操作');
        }
        return this.getByNo(orderNo);
    }
    actionToStatus(action) {
        switch(action){
            case 'pay':
                return 'funds_held';
            case 'mark_shipped':
                return 'supplier_shipped';
            case 'mark_in_transit':
                return 'in_transit';
            case 'mark_delivered':
                return 'delivered';
            case 'confirm':
                return 'buyer_confirmed';
            case 'open_dispute':
                return 'disputed';
            case 'resolve_dispute':
                return 'released'; // 或 refunded，按 resolution 内部再定
            case 'cancel':
                return 'cancelled';
            default:
                throw new _common.BadRequestException('未知操作');
        }
    }
    // ------------------------------------------------------------------ //
    // 支付二次校验：服务端向支付 Worker 查询 intent 状态，绝不前端直接置位
    // ------------------------------------------------------------------ //
    async handlePay(order, paymentRef, actor) {
        if (!paymentRef) paymentRequired('缺少支付 Intent 编号（paymentRef）');
        let intent = null;
        try {
            const res = await fetch(`${PAY_BASE}/status?id=${encodeURIComponent(paymentRef)}`, {
                method: 'GET',
                signal: AbortSignal.timeout(8000)
            });
            const text = await res.text();
            intent = text ? JSON.parse(text) : null;
            if (!res.ok) throw new Error(`status ${res.status}`);
        } catch (e) {
            paymentRequired(`支付状态校验失败：${e instanceof Error ? e.message : '网络错误'}`);
        }
        const paid = Boolean(intent?.paid) || [
            'paid',
            'complete',
            'completed',
            'succeeded',
            'held'
        ].includes(String(intent?.status || ''));
        if (!paid) {
            paymentRequired('支付 Intent 尚未完成付款，货款未进入托管');
        }
        // 金额核对：intent 金额（AED）必须与托管金额一致（容忍 1 迪拉姆以内的手续费差异由 escrowFee 覆盖，这里按托管额核对）
        if (intent?.amount != null) {
            const intentCents = (0, _money.aedToCents)(intent.amount);
            const expectedCents = (0, _money.aedToCents)(order.escrowAmountAed);
            if (Math.abs(intentCents - expectedCents) > 100) {
                paymentRequired(`支付金额与托管金额不一致（intent=${(0, _money.centsToAed)(intentCents)}，expected=${(0, _money.centsToAed)(expectedCents)}）`);
            }
        }
        await this.db.update(_schema.escrowOrders).set({
            status: 'funds_held',
            paymentStatus: 'held',
            paymentProvider: 'ziina',
            paymentRef
        }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id));
        await this.writeEvent(order.id, 'funds_held', actor, '平台二次校验通过，货款已托管');
        // 关联报价单置为已转化
        await this.db.update(_schema.marketQuotes).set({
            status: 'converted'
        }).where((0, _drizzleorm.eq)(_schema.marketQuotes.escrowOrderNo, order.orderNo)).catch(()=>undefined);
    }
    // ------------------------------------------------------------------ //
    // 放款 / 退款 / 纠纷
    // ------------------------------------------------------------------ //
    async releaseFunds(orderId, fromStatus, actor, note) {
        const rows = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, orderId)).limit(1);
        const order = rows[0];
        const now = new Date();
        await this.db.update(_schema.escrowOrders).set({
            status: 'released',
            paymentStatus: 'released',
            releasedAt: now,
            sellerPayoutAed: order.sellerPayoutAed,
            commissionAed: order.commissionAed
        }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, orderId));
        await this.writeEvent(orderId, 'released', actor, note || '验货期结束/买家确认，扣佣后放款给卖家');
        // 佣金台账：佣金 charge + 卖家放款 payout，均 settled
        await this.db.insert(_schema.commissionLedger).values({
            orderId,
            orderNo: order.orderNo,
            entryType: 'commission_charge',
            amountAed: order.commissionAed,
            rateBps: order.commissionRateBps,
            status: 'settled',
            note: `平台抽佣（${order.commissionRateBps} bps）`,
            settledAt: now
        });
        await this.db.insert(_schema.commissionLedger).values({
            orderId,
            orderNo: order.orderNo,
            entryType: 'seller_payout',
            amountAed: order.sellerPayoutAed,
            rateBps: order.commissionRateBps,
            status: 'settled',
            note: '扣除佣金后结算给卖家',
            settledAt: now
        });
    }
    async refundFunds(orderId, reason, refundCentsOverride) {
        const rows = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, orderId)).limit(1);
        const order = rows[0];
        const now = new Date();
        const refundCents = refundCentsOverride ?? (0, _money.aedToCents)(order.goodsAmountAed) + (0, _money.aedToCents)(order.shippingFeeAed);
        const commissionCents = (0, _money.aedToCents)(order.commissionAed);
        await this.db.update(_schema.escrowOrders).set({
            status: 'refunded',
            paymentStatus: 'refunded',
            refundedAt: now
        }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, orderId));
        await this.writeEvent(orderId, 'refunded', 'platform', reason);
        // 佣金退回台账
        if (commissionCents > 0) {
            await this.db.insert(_schema.commissionLedger).values({
                orderId,
                orderNo: order.orderNo,
                entryType: 'commission_refund',
                amountAed: (0, _money.centsToAed)(commissionCents),
                rateBps: order.commissionRateBps,
                status: 'settled',
                note: '订单退款，佣金全额退回',
                settledAt: now
            });
        }
    }
    async openDispute(order, dto, actor) {
        const reason = (dto.disputeReason || dto.note || '').trim();
        if (!reason) throw new _common.BadRequestException('纠纷原因不能为空');
        await this.db.update(_schema.escrowOrders).set({
            status: 'disputed'
        }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id));
        await this.writeEvent(order.id, 'disputed', actor, reason);
        await this.db.insert(_schema.escrowDisputes).values({
            orderId: order.id,
            reason,
            evidence: dto.evidence ?? [],
            status: 'open'
        });
    }
    async resolveDispute(order, dto, adminBypass) {
        if (!adminBypass) throw new _common.ForbiddenException('纠纷裁决仅平台管理员可操作');
        const resolution = dto.resolution;
        if (!resolution) throw new _common.BadRequestException('缺少裁决结果（resolution）');
        const disputeRows = await this.db.select().from(_schema.escrowDisputes).where((0, _drizzleorm.eq)(_schema.escrowDisputes.orderId, order.id)).orderBy((0, _drizzleorm.desc)(_schema.escrowDisputes.createdAt)).limit(1);
        const dispute = disputeRows[0];
        const now = new Date();
        if (resolution === 'resolved_seller') {
            await this.db.update(_schema.escrowDisputes).set({
                status: 'resolved_seller',
                resolutionNote: dto.note ?? '平台裁决支持卖家',
                resolvedAt: now
            }).where((0, _drizzleorm.eq)(_schema.escrowDisputes.id, dispute.id));
            await this.releaseFunds(order.id, 'disputed', 'platform', '纠纷裁决：支持卖家');
            return;
        }
        if (resolution === 'resolved_buyer') {
            await this.db.update(_schema.escrowDisputes).set({
                status: 'resolved_buyer',
                resolutionNote: dto.note ?? '平台裁决支持买家全额退款',
                resolvedAt: now
            }).where((0, _drizzleorm.eq)(_schema.escrowDisputes.id, dispute.id));
            await this.refundFunds(order.id, '纠纷裁决：支持买家全额退款');
            return;
        }
        // split：部分退款
        const refundCents = (0, _money.aedToCents)(dto.refundAmountAed ?? 0);
        const goodsCents = (0, _money.aedToCents)(order.goodsAmountAed);
        const shippingCents = (0, _money.aedToCents)(order.shippingFeeAed);
        if (refundCents <= 0 || refundCents > goodsCents + shippingCents) {
            throw new _common.BadRequestException('部分退款金额无效（须大于 0 且不超过货款+运费）');
        }
        const commissionCents = (0, _money.aedToCents)(order.commissionAed);
        const refundCommissionCents = goodsCents > 0 ? Math.round(commissionCents * refundCents / goodsCents) : 0;
        const netCommissionCents = commissionCents - refundCommissionCents;
        const payoutCents = goodsCents + shippingCents - refundCents - netCommissionCents;
        await this.db.update(_schema.escrowDisputes).set({
            status: 'split',
            resolutionNote: dto.note ?? '平台裁决：部分退款',
            refundAmountAed: (0, _money.centsToAed)(refundCents),
            resolvedAt: now
        }).where((0, _drizzleorm.eq)(_schema.escrowDisputes.id, dispute.id));
        await this.db.update(_schema.escrowOrders).set({
            status: 'released',
            paymentStatus: 'partially_refunded',
            releasedAt: now,
            commissionAed: (0, _money.centsToAed)(netCommissionCents),
            sellerPayoutAed: (0, _money.centsToAed)(payoutCents)
        }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, order.id));
        await this.writeEvent(order.id, 'released', 'platform', `纠纷裁决：部分退款 ${(0, _money.centsToAed)(refundCents)} AED`);
        await this.db.insert(_schema.commissionLedger).values({
            orderId: order.id,
            orderNo: order.orderNo,
            entryType: 'commission_charge',
            amountAed: (0, _money.centsToAed)(netCommissionCents),
            rateBps: order.commissionRateBps,
            status: 'settled',
            note: '部分退款后剩余货款对应的佣金',
            settledAt: now
        });
        if (refundCommissionCents > 0) {
            await this.db.insert(_schema.commissionLedger).values({
                orderId: order.id,
                orderNo: order.orderNo,
                entryType: 'commission_refund',
                amountAed: (0, _money.centsToAed)(refundCommissionCents),
                rateBps: order.commissionRateBps,
                status: 'settled',
                note: '部分退款对应退回的佣金',
                settledAt: now
            });
        }
        await this.db.insert(_schema.commissionLedger).values({
            orderId: order.id,
            orderNo: order.orderNo,
            entryType: 'seller_payout',
            amountAed: (0, _money.centsToAed)(payoutCents),
            rateBps: order.commissionRateBps,
            status: 'settled',
            note: '部分退款后结算给卖家',
            settledAt: now
        });
    }
    // ------------------------------------------------------------------ //
    // 到期自动放款（访问时判定并落库）
    // 理由：Render 免费实例会休眠，定时任务在冷启动后不保证触发；
    // 每次查询/管理端列表时惰性判定，只要有人查看就会把逾期单结算落库。
    // ------------------------------------------------------------------ //
    async ensureAutoRelease(orderId) {
        const rows = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, orderId)).limit(1);
        if (rows.length === 0) return;
        const order = rows[0];
        if (order.status !== 'delivered' || !order.autoReleaseAt) return;
        if (order.autoReleaseAt.getTime() > Date.now()) return;
        await this.db.update(_schema.escrowOrders).set({
            status: 'buyer_confirmed'
        }).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, orderId));
        await this.writeEvent(orderId, 'buyer_confirmed', 'system', '验货期届满，系统自动确认收货');
        await this.releaseFunds(orderId, 'delivered', 'system', '验货期届满，系统自动扣佣放款');
    }
    // ------------------------------------------------------------------ //
    // 管理端列表
    // ------------------------------------------------------------------ //
    async adminList(filters) {
        const page = Math.max(1, filters.page ?? 1);
        const pageSize = Math.min(50, Math.max(1, filters.pageSize ?? 12));
        const conditions = [];
        if (filters.status) conditions.push((0, _drizzleorm.eq)(_schema.escrowOrders.status, filters.status));
        if (filters.type) conditions.push((0, _drizzleorm.eq)(_schema.escrowOrders.type, filters.type));
        if (filters.search) {
            const q = `%${filters.search.toLowerCase()}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.escrowOrders.orderNo, q), (0, _drizzleorm.ilike)(_schema.escrowOrders.goodsTitleZh, q), (0, _drizzleorm.ilike)(_schema.escrowOrders.buyerName, q), (0, _drizzleorm.ilike)(_schema.escrowOrders.sellerName, q)));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.escrowOrders).where(whereClause);
        const rows = await this.db.select().from(_schema.escrowOrders).where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.escrowOrders.createdAt)).limit(pageSize).offset((page - 1) * pageSize);
        const items = [];
        for (const r of rows){
            await this.ensureAutoRelease(r.id);
            const refreshed = await this.db.select().from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.id, r.id)).limit(1);
            items.push(await this.mapOrder(refreshed[0]));
        }
        return {
            items,
            total: Number(total),
            page,
            pageSize
        };
    }
    // ------------------------------------------------------------------ //
    async writeEvent(orderId, status, actor, note) {
        await this.db.insert(_schema.escrowEvents).values({
            orderId,
            status,
            actor,
            note
        });
    }
    async nextOrderNo() {
        const year = new Date().getFullYear();
        const likePrefix = `ESC-${year}-`;
        const rows = await this.db.select({
            orderNo: _schema.escrowOrders.orderNo
        }).from(_schema.escrowOrders).where((0, _drizzleorm.sql)`${_schema.escrowOrders.orderNo} LIKE ${likePrefix + '%'}`).limit(500);
        let maxSeq = 0;
        for (const r of rows){
            const m = /-(\d+)$/.exec(r.orderNo);
            if (m) maxSeq = Math.max(maxSeq, parseInt(m[1], 10));
        }
        return `ESC-${year}-${String(maxSeq + 1).padStart(4, '0')}`;
    }
    async mapOrder(row) {
        const eventRows = await this.db.select().from(_schema.escrowEvents).where((0, _drizzleorm.eq)(_schema.escrowEvents.orderId, row.id)).orderBy(_schema.escrowEvents.createdAt);
        const timeline = eventRows.map((e)=>({
                status: e.status,
                at: e.createdAt instanceof Date ? e.createdAt.toISOString() : String(e.createdAt),
                actor: e.actor,
                note: e.note
            }));
        const disputeRows = await this.db.select().from(_schema.escrowDisputes).where((0, _drizzleorm.eq)(_schema.escrowDisputes.orderId, row.id)).orderBy((0, _drizzleorm.desc)(_schema.escrowDisputes.createdAt)).limit(1);
        let dispute = null;
        if (disputeRows.length > 0) {
            const d = disputeRows[0];
            dispute = {
                id: d.id,
                orderId: d.orderId,
                reason: d.reason,
                evidence: d.evidence ?? [],
                status: d.status,
                resolutionNote: d.resolutionNote ?? null,
                refundAmountAed: d.refundAmountAed != null ? String(d.refundAmountAed) : null,
                createdAt: d.createdAt instanceof Date ? d.createdAt.toISOString() : String(d.createdAt),
                resolvedAt: d.resolvedAt ? d.resolvedAt instanceof Date ? d.resolvedAt.toISOString() : String(d.resolvedAt) : null
            };
        }
        return {
            id: row.id,
            orderNo: row.orderNo,
            postId: row.postId ?? null,
            postNo: row.postNo ?? null,
            type: row.type,
            buyerName: row.buyerName,
            buyerPhone: row.buyerPhone,
            buyerWhatsapp: row.buyerWhatsapp ?? null,
            sellerName: row.sellerName,
            sellerPhone: row.sellerPhone,
            sellerCompany: row.sellerCompany ?? null,
            goodsTitleZh: row.goodsTitleZh,
            goodsTitleEn: row.goodsTitleEn ?? null,
            goodsTitleAr: row.goodsTitleAr ?? null,
            quantity: row.quantity,
            unit: row.unit ?? null,
            unitPriceAed: String(row.unitPriceAed),
            goodsAmountAed: String(row.goodsAmountAed),
            shippingFeeAed: String(row.shippingFeeAed),
            escrowFeeAed: String(row.escrowFeeAed),
            escrowAmountAed: String(row.escrowAmountAed),
            commissionRateBps: row.commissionRateBps,
            commissionAed: String(row.commissionAed),
            sellerPayoutAed: String(row.sellerPayoutAed),
            status: row.status,
            paymentStatus: row.paymentStatus,
            paymentProvider: row.paymentProvider ?? null,
            paymentRef: row.paymentRef ?? null,
            carrier: row.carrier ?? null,
            trackingNo: row.trackingNo ?? null,
            inspectionDays: row.inspectionDays,
            autoReleaseAt: row.autoReleaseAt ? row.autoReleaseAt instanceof Date ? row.autoReleaseAt.toISOString() : String(row.autoReleaseAt) : null,
            timeline,
            dispute,
            createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : String(row.createdAt),
            updatedAt: row.updatedAt instanceof Date ? row.updatedAt.toISOString() : String(row.updatedAt),
            releasedAt: row.releasedAt ? row.releasedAt instanceof Date ? row.releasedAt.toISOString() : String(row.releasedAt) : null,
            refundedAt: row.refundedAt ? row.refundedAt instanceof Date ? row.refundedAt.toISOString() : String(row.refundedAt) : null
        };
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(EscrowService.name);
    }
};
EscrowService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], EscrowService);

//# sourceMappingURL=escrow.service.js.map