"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuraService", {
    enumerable: true,
    get: function() {
        return AuraService;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _databasemodule = require("../../database/database.module");
const _authservice = require("../auth/auth.service");
const _auraconstants = require("./aura.constants");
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
const PAY_WORKER_URL = (process.env.PAY_WORKER_URL || 'https://pay.sonikaco.com').replace(/\/+$/, '');
const AURA_PUBLIC_URL = (process.env.AURA_PUBLIC_URL || 'https://shop.sonikaco.com/aura').replace(/\/+$/, '');
function mapProfile(row) {
    return {
        id: row.id,
        customerId: row.customer_id,
        code: row.code,
        name_en: row.name_en,
        name_zh: row.name_zh,
        age: row.age,
        gender: row.gender,
        country: row.country,
        countryCode: row.country_code,
        city: row.city,
        flag: row.flag,
        role_en: row.role_en,
        role_zh: row.role_zh,
        bio_en: row.bio_en,
        bio_zh: row.bio_zh,
        photos: row.photos || [],
        heightCm: row.height_cm || 0,
        langs: row.langs || '',
        dynamicKey: row.dynamic_key || 'all',
        dynamic_en: row.dynamic_en || '',
        dynamic_zh: row.dynamic_zh || '',
        ind_en: row.ind_en || '',
        ind_zh: row.ind_zh || '',
        tags_en: row.tags_en || [],
        tags_zh: row.tags_zh || [],
        verified: !!row.verified,
        vip: !!row.vip,
        online: !!row.online,
        matchScore: row.match_score || 90,
        newestOrder: row.newest_order || 0,
        isDemo: !!row.is_demo
    };
}
let AuraService = class AuraService {
    async bootstrap(customerId) {
        const [customer, membership, savedRows, blockedRows, threadRows] = await Promise.all([
            this.authService.getCustomerById(customerId),
            this.getMembership(customerId),
            this.db.execute((0, _drizzleorm.sql)`SELECT profile_id FROM aura_saves WHERE customer_id = ${customerId}`),
            this.db.execute((0, _drizzleorm.sql)`SELECT profile_id FROM aura_blocks WHERE customer_id = ${customerId}`),
            this.db.execute((0, _drizzleorm.sql)`SELECT COUNT(*)::int AS count FROM aura_threads WHERE customer_id = ${customerId}`)
        ]);
        return {
            customer,
            membership,
            savedIds: savedRows.map((r)=>r.profile_id),
            blockedIds: blockedRows.map((r)=>r.profile_id),
            counts: {
                saved: savedRows.length,
                blocked: blockedRows.length,
                threads: Number(threadRows[0]?.count || 0)
            }
        };
    }
    async getMembership(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT customer_id, tier, active_until, seller_tier, seller_active_until,
             credits, super_likes, boosts
      FROM aura_memberships
      WHERE customer_id = ${customerId}
      LIMIT 1
    `);
        const row = rows[0];
        if (!row) {
            await this.db.execute((0, _drizzleorm.sql)`
        INSERT INTO aura_memberships (customer_id, tier, credits)
        VALUES (${customerId}, 'guest', 300)
        ON CONFLICT (customer_id) DO NOTHING
      `);
            return {
                tier: 'guest',
                activeUntil: null,
                sellerTier: 'none',
                sellerActiveUntil: null,
                credits: 300,
                superLikes: 3,
                boosts: 1,
                vipActive: false,
                sellerActive: false
            };
        }
        const now = Date.now();
        const vipActive = !!row?.active_until && new Date(row.active_until).getTime() > now;
        const sellerActive = !!row?.seller_active_until && new Date(row.seller_active_until).getTime() > now;
        return {
            tier: vipActive ? row?.tier || 'guest' : 'guest',
            activeUntil: vipActive ? row?.active_until : null,
            sellerTier: sellerActive ? row?.seller_tier || 'none' : 'none',
            sellerActiveUntil: sellerActive ? row?.seller_active_until : null,
            credits: Number(row?.credits || 0),
            superLikes: Number(row?.super_likes || 0),
            boosts: Number(row?.boosts || 0),
            vipActive,
            sellerActive
        };
    }
    async isVip(customerId) {
        const membership = await this.getMembership(customerId);
        return membership.vipActive && membership.tier !== 'guest';
    }
    async listProfiles(customerId, query) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_profiles
      WHERE status = 'active'
      ORDER BY sort_order ASC, newest_order DESC, created_at DESC
    `);
        const savedRows = customerId ? await this.db.execute((0, _drizzleorm.sql)`SELECT profile_id FROM aura_saves WHERE customer_id = ${customerId}`) : [];
        const savedSet = new Set(savedRows.map((r)=>r.profile_id));
        let list = rows.filter((p)=>!p.is_demo || process.env.AURA_SHOW_DEMO === 'true');
        const q = String(query.q || '').trim().toLowerCase();
        if (q) {
            list = list.filter((p)=>[
                    p.name_en,
                    p.name_zh,
                    p.city,
                    p.country,
                    p.role_en,
                    p.role_zh,
                    p.code
                ].join(' ').toLowerCase().includes(q));
        }
        if (query.country && query.country !== 'all') {
            list = list.filter((p)=>p.country === query.country);
        }
        if (query.city && query.city !== 'all') {
            list = list.filter((p)=>p.city === query.city);
        }
        if (query.dynamic && query.dynamic !== 'all') {
            list = list.filter((p)=>p.dynamic_key === query.dynamic);
        }
        if (query.online === 'true') list = list.filter((p)=>p.online);
        if (query.verified === 'true') list = list.filter((p)=>p.verified);
        if (query.vip === 'true') list = list.filter((p)=>p.vip);
        if (query.saved === 'true') list = list.filter((p)=>savedSet.has(p.id));
        const sort = query.sort || 'match';
        if (sort === 'newest') list.sort((a, b)=>b.newest_order - a.newest_order);
        else if (sort === 'age_asc') list.sort((a, b)=>a.age - b.age);
        else if (sort === 'age_desc') list.sort((a, b)=>b.age - a.age);
        else if (sort === 'vip') list.sort((a, b)=>Number(b.vip) - Number(a.vip) || b.match_score - a.match_score);
        else list.sort((a, b)=>b.match_score - a.match_score);
        const pageSize = Math.min(48, Math.max(1, Number(query.pageSize || 12)));
        const total = list.length;
        const totalPages = Math.max(1, Math.ceil(total / pageSize));
        const page = Math.min(totalPages, Math.max(1, Number(query.page || 1)));
        const slice = list.slice((page - 1) * pageSize, page * pageSize);
        return {
            total,
            page,
            pageSize,
            totalPages,
            members: slice.map((p)=>({
                    ...mapProfile(p),
                    saved: savedSet.has(p.id)
                }))
        };
    }
    async requireProfile(profileId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_profiles
      WHERE id = ${profileId} AND status = 'active'
      LIMIT 1
    `);
        const row = rows[0];
        if (!row) throw new _common.NotFoundException('会员不存在');
        return row;
    }
    async toggleSave(customerId, profileId) {
        await this.requireProfile(profileId);
        const deleted = await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_saves
      WHERE customer_id = ${customerId} AND profile_id = ${profileId}
      RETURNING profile_id
    `);
        if (deleted.length > 0) {
            return {
                saved: false
            };
        }
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_saves (customer_id, profile_id)
      VALUES (${customerId}, ${profileId})
      ON CONFLICT DO NOTHING
    `);
        return {
            saved: true
        };
    }
    async toggleBlock(customerId, profileId) {
        await this.requireProfile(profileId);
        const deleted = await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_blocks
      WHERE customer_id = ${customerId} AND profile_id = ${profileId}
      RETURNING profile_id
    `);
        if (deleted.length > 0) {
            return {
                blocked: false
            };
        }
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_blocks (customer_id, profile_id)
      VALUES (${customerId}, ${profileId})
      ON CONFLICT DO NOTHING
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_saves
      WHERE customer_id = ${customerId} AND profile_id = ${profileId}
    `);
        return {
            blocked: true
        };
    }
    async listThreads(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT t.id, t.profile_id, t.last_message_at, t.last_read_at,
             p.code, p.name_en, p.name_zh, p.city, p.country, p.flag, p.photos,
             p.age, p.role_en, p.role_zh,
             (SELECT m.body FROM aura_messages m
              WHERE m.thread_id = t.id ORDER BY m.created_at DESC LIMIT 1) AS last_body,
             (SELECT m.sender FROM aura_messages m
              WHERE m.thread_id = t.id ORDER BY m.created_at DESC LIMIT 1) AS last_sender,
             (SELECT COUNT(*)::int FROM aura_messages m
              WHERE m.thread_id = t.id AND m.sender = 'profile'
                AND m.created_at > COALESCE(t.last_read_at, to_timestamp(0))) AS unread
      FROM aura_threads t
      JOIN aura_profiles p ON p.id = t.profile_id
      WHERE t.customer_id = ${customerId}
      ORDER BY t.last_message_at DESC NULLS LAST, t.created_at DESC
      LIMIT 50
    `);
        return rows.map((r)=>({
                id: r.id,
                profileId: r.profile_id,
                lastMessageAt: r.last_message_at,
                lastBody: r.last_body || '',
                lastSender: r.last_sender || '',
                unread: Number(r.unread || 0),
                member: mapProfile({
                    ...r,
                    photos: r.photos,
                    verified: false,
                    vip: false,
                    online: false,
                    match_score: 90,
                    newest_order: 0,
                    is_demo: false
                })
            }));
    }
    async openThread(customerId, profileId) {
        await this.requireProfile(profileId);
        const blocked = await this.db.execute((0, _drizzleorm.sql)`
      SELECT 1 FROM aura_blocks
      WHERE customer_id = ${customerId} AND profile_id = ${profileId}
      LIMIT 1
    `);
        if (blocked.length > 0) {
            throw new _common.ForbiddenException('已屏蔽该会员');
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_threads (customer_id, profile_id)
      VALUES (${customerId}, ${profileId})
      ON CONFLICT (customer_id, profile_id)
      DO UPDATE SET customer_id = EXCLUDED.customer_id
      RETURNING id
    `);
        return {
            id: rows[0]?.id
        };
    }
    async requireThread(customerId, threadId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_threads
      WHERE id = ${threadId} AND customer_id = ${customerId}
      LIMIT 1
    `);
        const thread = rows[0];
        if (!thread) throw new _common.NotFoundException('会话不存在');
        return thread;
    }
    async listMessages(customerId, threadId) {
        await this.requireThread(customerId, threadId);
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, sender, body, created_at
      FROM aura_messages
      WHERE thread_id = ${threadId}
      ORDER BY created_at ASC
      LIMIT 200
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_threads SET last_read_at = now()
      WHERE id = ${threadId} AND customer_id = ${customerId}
    `);
        return rows.map((m)=>({
                id: m.id,
                sender: m.sender,
                text: m.body,
                time: m.created_at
            }));
    }
    async sendMessage(customerId, threadId, body) {
        const thread = await this.requireThread(customerId, threadId);
        const text = String(body || '').trim();
        if (!text) throw new _common.BadRequestException('消息不能为空');
        if (text.length > 1000) throw new _common.BadRequestException('消息过长');
        const leak = (0, _auraconstants.inspectAuraMessage)(text);
        if (leak.blocked) {
            throw new _common.BadRequestException(`已拦截外部联系方式（${leak.ruleLabel}）`);
        }
        const vip = await this.isVip(customerId);
        if (!vip) {
            const countRows = await this.db.execute((0, _drizzleorm.sql)`
        SELECT COUNT(*)::int AS count FROM aura_messages
        WHERE thread_id = ${threadId} AND sender = 'member'
      `);
            const sent = Number(countRows[0]?.count || 0);
            if (sent >= _auraconstants.AURA_NON_MEMBER_MESSAGE_LIMIT) {
                throw new _common.ForbiddenException(`非会员每个会话最多发送 ${_auraconstants.AURA_NON_MEMBER_MESSAGE_LIMIT} 条消息，请升级 VIP`);
            }
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_messages (thread_id, sender, body)
      VALUES (${threadId}, 'member', ${text})
      RETURNING id, sender, body, created_at
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_threads SET last_message_at = now()
      WHERE id = ${threadId}
    `);
        const m = rows[0];
        return {
            id: m.id,
            sender: m.sender,
            text: m.body,
            time: m.created_at
        };
    }
    async createPaymentIntent(customerId, dto) {
        const kind = dto.kind;
        if (![
            'vip',
            'seller',
            'showcase'
        ].includes(kind)) {
            throw new _common.BadRequestException('不支持的支付类型');
        }
        let amount = 0;
        let tier = null;
        let itemId = null;
        let title = 'AURA';
        if (kind === 'vip') {
            tier = String(dto.tier || '').toLowerCase();
            amount = _auraconstants.AURA_VIP_PRICES[tier];
            if (!amount) throw new _common.BadRequestException('无效的 VIP 方案');
            title = `AURA VIP ${tier}`;
        } else if (kind === 'seller') {
            tier = String(dto.tier || '').toLowerCase();
            amount = _auraconstants.AURA_SELLER_PRICES[tier];
            if (!amount) throw new _common.BadRequestException('无效的卖家 VIP 方案');
            title = `AURA Seller VIP ${tier}`;
        } else {
            itemId = String(dto.itemId || '');
            if (!itemId) throw new _common.BadRequestException('缺少橱窗单品 ID');
            const itemRows = await this.db.execute((0, _drizzleorm.sql)`
        SELECT id, price_aed, title_en, status
        FROM aura_showcase_items
        WHERE id = ${itemId}
        LIMIT 1
      `);
            const item = itemRows[0];
            if (!item || item.status !== 'active') throw new _common.NotFoundException('单品不存在');
            amount = Number(item.price_aed);
            title = item.title_en || 'AURA Showcase Item';
            if (!amount || amount < 2) throw new _common.BadRequestException('单品金额无效');
        }
        const promoCode = String(dto.promoCode || '').trim().toUpperCase();
        const discount = _auraconstants.AURA_PROMOS[promoCode] || 0;
        const finalAmount = Math.round(amount * (1 - discount) * 100) / 100;
        if (finalAmount < 2) throw new _common.BadRequestException('支付金额低于 Ziina 最低 2 AED');
        const orderNo = `AURA-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
        const inserted = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_orders
        (order_no, customer_id, kind, tier, item_id, amount_aed, promo_code, status, provider)
      VALUES
        (${orderNo}, ${customerId}, ${kind}, ${tier}, ${itemId}, ${finalAmount}, ${promoCode || null}, 'pending', 'ziina')
      RETURNING id, order_no
    `);
        const order = inserted[0];
        const successUrl = `${AURA_PUBLIC_URL}/?payment=success&orderId=${order.id}`;
        const cancelUrl = `${AURA_PUBLIC_URL}/?payment=cancel&orderId=${order.id}`;
        let payload;
        try {
            const res = await fetch(`${PAY_WORKER_URL}/intent`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    amountAed: finalAmount,
                    orderId: order.id,
                    orderNo: order.order_no,
                    customerEmail: (await this.authService.getCustomerById(customerId))?.email || '',
                    successUrl,
                    cancelUrl
                })
            });
            payload = await res.json().catch(()=>({}));
            if (!res.ok || !payload?.redirectUrl) {
                throw new Error(payload?.error || 'ziina_create_failed');
            }
        } catch (e) {
            await this.db.execute((0, _drizzleorm.sql)`
        UPDATE aura_orders SET status = 'failed' WHERE id = ${order.id}
      `);
            throw new _common.BadGatewayException(`支付通道创建失败：${e?.message || e}`);
        }
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_orders
      SET intent_id = ${payload.id || null},
          redirect_url = ${payload.redirectUrl},
          status = 'pending'
      WHERE id = ${order.id}
    `);
        return {
            orderId: order.id,
            orderNo: order.order_no,
            amountAed: finalAmount,
            discount,
            promoCode: promoCode || null,
            title,
            redirectUrl: payload.redirectUrl,
            test: !!payload.test
        };
    }
    async paymentStatus(customerId, orderId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_orders
      WHERE id = ${orderId} AND customer_id = ${customerId}
      LIMIT 1
    `);
        const order = rows[0];
        if (!order) throw new _common.NotFoundException('订单不存在');
        if (order.status === 'pending' && order.intent_id) {
            try {
                const res = await fetch(`${PAY_WORKER_URL}/status?id=${encodeURIComponent(order.intent_id)}`);
                const data = await res.json().catch(()=>({}));
                const expectedFils = Math.round(Number(order.amount_aed) * 100);
                const actualFils = Number(data?.amount || 0);
                const amountOk = !actualFils || actualFils === expectedFils;
                if (res.ok && data?.paid && amountOk) {
                    await this.fulfillOrder(order);
                }
            } catch  {
            // 查询失败保持 pending，前端可重试
            }
        }
        const fresh = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_orders WHERE id = ${orderId} LIMIT 1
    `);
        const current = fresh[0] || order;
        return {
            orderId: current.id,
            orderNo: current.order_no,
            kind: current.kind,
            tier: current.tier,
            status: current.status,
            paid: current.status === 'paid',
            amountAed: Number(current.amount_aed),
            paidAt: current.paid_at
        };
    }
    async fulfillOrder(order) {
        await this.db.transaction(async (tx)=>{
            const claimed = await tx.execute((0, _drizzleorm.sql)`
        UPDATE aura_orders
        SET status = 'paid', paid_at = now()
        WHERE id = ${order.id} AND status = 'pending'
        RETURNING id
      `);
            if (claimed.length === 0) return;
            if (order.kind === 'vip') {
                const credits = _auraconstants.AURA_VIP_CREDITS[order.tier || ''] || 0;
                const extraSuper = order.tier === 'diamond' ? 50 : order.tier === 'gold' ? 15 : 5;
                const extraBoosts = order.tier === 'diamond' ? 15 : order.tier === 'gold' ? 5 : 1;
                await tx.execute((0, _drizzleorm.sql)`
          INSERT INTO aura_memberships
            (customer_id, tier, active_until, credits, super_likes, boosts)
          VALUES
            (${order.customer_id}, ${order.tier}, now() + interval '30 days',
             ${credits}, ${extraSuper}, ${extraBoosts})
          ON CONFLICT (customer_id) DO UPDATE SET
            tier = EXCLUDED.tier,
            active_until = GREATEST(aura_memberships.active_until, EXCLUDED.active_until),
            credits = aura_memberships.credits + EXCLUDED.credits,
            super_likes = aura_memberships.super_likes + EXCLUDED.super_likes,
            boosts = aura_memberships.boosts + EXCLUDED.boosts,
            updated_at = now()
        `);
            } else if (order.kind === 'seller') {
                await tx.execute((0, _drizzleorm.sql)`
          INSERT INTO aura_memberships
            (customer_id, tier, active_until, seller_tier, seller_active_until)
          VALUES
            (${order.customer_id}, 'guest', now(), ${order.tier},
             now() + interval '30 days')
          ON CONFLICT (customer_id) DO UPDATE SET
            seller_tier = EXCLUDED.seller_tier,
            seller_active_until = GREATEST(
              COALESCE(aura_memberships.seller_active_until, now()),
              EXCLUDED.seller_active_until
            ),
            updated_at = now()
        `);
            }
            await tx.execute((0, _drizzleorm.sql)`
        INSERT INTO aura_ledger (customer_id, order_id, title, amount_aed, credits, gateway)
        VALUES (
          ${order.customer_id}, ${order.id},
          ${`AURA ${order.kind.toUpperCase()} ${order.tier || ''}`.trim()},
          ${Number(order.amount_aed)},
          ${order.kind === 'vip' ? `+${_auraconstants.AURA_VIP_CREDITS[order.tier || ''] || 0} Cr` : ''},
          'Ziina'
        )
      `);
        });
    }
    async listShowcase() {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT i.*, p.name_en AS seller_name_en, p.name_zh AS seller_name_zh,
             p.city AS seller_city, p.flag AS seller_flag, p.photos AS seller_photos
      FROM aura_showcase_items i
      JOIN aura_profiles p ON p.id = i.seller_profile_id
      WHERE i.status = 'active'
      ORDER BY i.sort_order ASC, i.created_at DESC
      LIMIT 100
    `);
        return rows.map((i)=>({
                id: i.id,
                sellerId: i.seller_profile_id,
                sellerName: i.seller_name_en || i.seller_name_zh,
                sellerCity: i.seller_city,
                sellerFlag: i.seller_flag,
                category: i.category,
                title_en: i.title_en,
                title_zh: i.title_zh,
                desc_en: i.desc_en,
                desc_zh: i.desc_zh,
                priceAED: Number(i.price_aed),
                photos: i.photos || []
            }));
    }
    async sendGift(customerId, peerId, gift) {
        const membership = await this.getMembership(customerId);
        const cost = Math.max(1, Number(gift.costCr || 25));
        if (membership.credits < cost) {
            throw new _common.ForbiddenException('缘遇积分不足，请先充值');
        }
        const profileId = await this.resolveProfileId(peerId);
        const threadRows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_threads (customer_id, profile_id)
      VALUES (${customerId}, ${profileId})
      ON CONFLICT (customer_id, profile_id)
      DO UPDATE SET customer_id = EXCLUDED.customer_id
      RETURNING id
    `);
        const threadId = threadRows[0].id;
        const text = `${gift.emoji || '🌹'} Sent gift "${gift.label || 'Rose'}" (-${cost} Cr)`;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_messages (thread_id, sender, body)
      VALUES (${threadId}, 'member', ${text})
      RETURNING id, sender, body, created_at
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_memberships
      SET credits = GREATEST(0, credits - ${cost}), updated_at = now()
      WHERE customer_id = ${customerId}
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_ledger (customer_id, title, amount_aed, credits, gateway)
      VALUES (${customerId}, ${`Gift: ${gift.label || 'Rose'}`}, 0, ${`-${cost} Cr`}, 'Credits')
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_threads SET last_message_at = now() WHERE id = ${threadId}
    `);
        const m = rows[0];
        return {
            ok: true,
            message: {
                id: m.id,
                sender: 'me',
                text: m.body,
                time: m.created_at
            },
            credits: membership.credits - cost
        };
    }
    async resolveProfileId(peerId) {
        const key = String(peerId || '').trim();
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id FROM aura_profiles
      WHERE (code = ${key} OR id::text = ${key}) AND status = 'active'
      LIMIT 1
    `);
        const row = rows[0];
        if (!row) throw new _common.NotFoundException('会员不存在');
        return row.id;
    }
    async compatMessages(customerId, peerId) {
        const profileId = await this.resolveProfileId(peerId);
        const threadRows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_threads (customer_id, profile_id)
      VALUES (${customerId}, ${profileId})
      ON CONFLICT (customer_id, profile_id)
      DO UPDATE SET customer_id = EXCLUDED.customer_id
      RETURNING id
    `);
        const threadId = threadRows[0].id;
        const messages = await this.listMessages(customerId, threadId);
        const sentCount = messages.filter((m)=>m.sender === 'member').length;
        const membership = await this.getMembership(customerId);
        const isVip = membership.vipActive;
        return {
            ok: true,
            peerId,
            messages: messages.map((m)=>({
                    id: m.id,
                    sender: m.sender === 'member' ? 'me' : 'them',
                    type: 'text',
                    text: m.text,
                    time: m.time
                })),
            quota: {
                isVip,
                limit: _auraconstants.AURA_NON_MEMBER_MESSAGE_LIMIT,
                sentCount,
                remaining: isVip ? 999 : Math.max(0, _auraconstants.AURA_NON_MEMBER_MESSAGE_LIMIT - sentCount)
            },
            credits: membership.credits
        };
    }
    async compatSendMessage(customerId, peerId, text) {
        const profileId = await this.resolveProfileId(peerId);
        const threadRows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_threads (customer_id, profile_id)
      VALUES (${customerId}, ${profileId})
      ON CONFLICT (customer_id, profile_id)
      DO UPDATE SET customer_id = EXCLUDED.customer_id
      RETURNING id
    `);
        const threadId = threadRows[0].id;
        const message = await this.sendMessage(customerId, threadId, text);
        const membership = await this.getMembership(customerId);
        const sentCount = Number((await this.db.execute((0, _drizzleorm.sql)`
          SELECT COUNT(*)::int AS count FROM aura_messages
          WHERE thread_id = ${threadId} AND sender = 'member'
        `))[0]?.count || 0);
        return {
            ok: true,
            message: {
                ...message,
                sender: 'me',
                type: 'text'
            },
            quota: {
                isVip: membership.vipActive,
                limit: _auraconstants.AURA_NON_MEMBER_MESSAGE_LIMIT,
                sentCount,
                remaining: membership.vipActive ? 999 : Math.max(0, _auraconstants.AURA_NON_MEMBER_MESSAGE_LIMIT - sentCount)
            }
        };
    }
    async compatCreatePayment(customerId, body) {
        let kind = 'vip';
        let tier = body.tier;
        if (body.kind === 'seller_vip') {
            kind = 'seller';
            tier = body.sellerTier === 'seller_199' ? 'gold' : 'silver';
        } else if (body.kind === 'showcase_item') {
            kind = 'showcase';
        }
        const result = await this.createPaymentIntent(customerId, {
            kind,
            tier,
            itemId: body.itemId,
            promoCode: body.promoCode
        });
        const membership = await this.getMembership(customerId);
        const customer = await this.authService.getCustomerById(customerId);
        return {
            ok: true,
            orderRef: result.orderNo,
            orderId: result.orderId,
            amountAED: result.amountAed,
            amountFils: Math.round(result.amountAed * 100),
            currency: 'AED',
            redirect_url: result.redirectUrl,
            order: {
                orderRef: result.orderNo,
                kind,
                title: result.title,
                finalAmountAED: result.amountAed,
                discountRate: result.discount,
                currency: 'AED',
                gateway: 'ziina',
                status: 'pending'
            },
            user: {
                id: customerId,
                name: customer?.fullName || customer?.email || 'Member',
                email: customer?.email || '',
                tier: membership.tier,
                sellerTier: membership.sellerTier,
                credits: membership.credits
            }
        };
    }
    async confirmAge18(customerId) {
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE customers SET age18_confirmed_at = now() WHERE id = ${customerId}
    `);
        return {
            ok: true,
            confirmed: true
        };
    }
    async adminListProfiles() {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_profiles ORDER BY sort_order ASC, created_at DESC
    `);
        return rows.map(mapProfile);
    }
    async adminImportProfiles(profiles) {
        if (!Array.isArray(profiles) || profiles.length === 0) {
            throw new _common.BadRequestException('profiles 不能为空');
        }
        if (profiles.length > 500) {
            throw new _common.BadRequestException('单次最多导入 500 条');
        }
        let upserted = 0;
        for (const p of profiles){
            const code = String(p.code || '').trim();
            const nameEn = String(p.name_en || p.nameEn || '').trim();
            if (!code || !nameEn) {
                throw new _common.BadRequestException('每条会员必须有 code 和 name_en');
            }
            const photos = Array.isArray(p.photos) ? p.photos.filter((x)=>typeof x === 'string') : [];
            await this.db.execute((0, _drizzleorm.sql)`
        INSERT INTO aura_profiles
          (code, customer_id, name_en, name_zh, age, gender, country, country_code,
           city, flag, role_en, role_zh, bio_en, bio_zh, photos, height_cm, langs,
           dynamic_key, dynamic_en, dynamic_zh, ind_en, ind_zh, tags_en, tags_zh,
           verified, vip, online, match_score, newest_order, is_demo, status)
        VALUES
          (${code}, ${p.customerId || null}, ${nameEn}, ${p.name_zh || p.nameZh || nameEn},
           ${Number(p.age || 0)}, ${p.gender || 'female'}, ${p.country || ''},
           ${p.countryCode || p.country_code || ''}, ${p.city || ''}, ${p.flag || ''},
           ${p.role_en || p.roleEn || ''}, ${p.role_zh || p.roleZh || ''},
           ${p.bio_en || p.bioEn || ''}, ${p.bio_zh || p.bioZh || ''},
           ${photos}, ${Number(p.heightCm || p.height_cm || 0)}, ${p.langs || ''},
           ${p.dynamicKey || p.dynamic_key || 'all'}, ${p.dynamic_en || ''}, ${p.dynamic_zh || ''},
           ${p.ind_en || ''}, ${p.ind_zh || ''},
           ${Array.isArray(p.tags_en) ? p.tags_en : []},
           ${Array.isArray(p.tags_zh) ? p.tags_zh : []},
           ${!!p.verified}, ${!!p.vip}, ${!!p.online},
           ${Number(p.matchScore || p.match_score || 90)},
           ${Number(p.newestOrder || p.newest_order || 0)},
           ${!!p.isDemo}, ${p.status || 'active'})
        ON CONFLICT (code) DO UPDATE SET
          customer_id = EXCLUDED.customer_id,
          name_en = EXCLUDED.name_en,
          name_zh = EXCLUDED.name_zh,
          age = EXCLUDED.age,
          gender = EXCLUDED.gender,
          country = EXCLUDED.country,
          country_code = EXCLUDED.country_code,
          city = EXCLUDED.city,
          flag = EXCLUDED.flag,
          role_en = EXCLUDED.role_en,
          role_zh = EXCLUDED.role_zh,
          bio_en = EXCLUDED.bio_en,
          bio_zh = EXCLUDED.bio_zh,
          photos = EXCLUDED.photos,
          height_cm = EXCLUDED.height_cm,
          langs = EXCLUDED.langs,
          dynamic_key = EXCLUDED.dynamic_key,
          dynamic_en = EXCLUDED.dynamic_en,
          dynamic_zh = EXCLUDED.dynamic_zh,
          ind_en = EXCLUDED.ind_en,
          ind_zh = EXCLUDED.ind_zh,
          tags_en = EXCLUDED.tags_en,
          tags_zh = EXCLUDED.tags_zh,
          verified = EXCLUDED.verified,
          vip = EXCLUDED.vip,
          online = EXCLUDED.online,
          match_score = EXCLUDED.match_score,
          newest_order = EXCLUDED.newest_order,
          is_demo = EXCLUDED.is_demo,
          status = EXCLUDED.status,
          updated_at = now()
      `);
            upserted += 1;
        }
        return {
            upserted
        };
    }
    async adminDeleteProfile(id) {
        await this.db.execute((0, _drizzleorm.sql)`DELETE FROM aura_profiles WHERE id = ${id}`);
        return {
            ok: true
        };
    }
    constructor(db, authService){
        this.db = db;
        this.authService = authService;
    }
};
AuraService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase,
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService
    ])
], AuraService);

//# sourceMappingURL=aura.service.js.map