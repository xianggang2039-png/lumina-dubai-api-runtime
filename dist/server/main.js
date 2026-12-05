"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _core = require("@nestjs/core");
const _common = require("@nestjs/common");
const _express = require("express");
const _path = require("path");
const _hbs = require("hbs");
const _drizzleorm = require("drizzle-orm");
const _appmodule = require("./app.module");
const _databasemodule = require("./database/database.module");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
async function bootstrap() {
    const app = await _core.NestFactory.create(_appmodule.AppModule, {
        abortOnError: process.env.NODE_ENV !== 'development'
    });
    // 轻量自迁移：新列不存在时自动补列（复用后端到 Neon 的连接，规避外网直连不稳定）
    const logger = new _common.Logger('Bootstrap');
    // 生产环境默认跳过启动期 DDL：避免每次冷启动串行执行数百条 ALTER/CREATE。
    // 需要执行迁移时显式设置 RUN_STARTUP_MIGRATIONS=true 并重启一次。
    const runStartupMigrations = process.env.RUN_STARTUP_MIGRATIONS === 'true';
    if (runStartupMigrations) {
        try {
            const db = app.get(_databasemodule.DRIZZLE_DATABASE);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS photo_access text NOT NULL DEFAULT 'all'`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ALTER COLUMN customer_id DROP NOT NULL`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true`);
            // 技师工作台：在线班次（下班自动下线首页推荐）
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS is_online boolean NOT NULL DEFAULT true`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS shift_started_at timestamptz`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS last_seen_at timestamptz`);
            // 可服务区域（技师自己填：Dubai Marina、JBR、Downtown…）
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS service_areas text[] NOT NULL DEFAULT '{}'`);
            // 技师认证视频（本人出镜，后台审批时可查看）
            try {
                await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS verification_video text`);
            } catch (e) {
                logger.warn('migration skipped: technicians.verification_video');
            }
            // 预约全流程时间戳 + 线下收款 / 加钟 / 优惠券 / 结算备注
            for (const stmt of [
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS accepted_at timestamptz',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS en_route_at timestamptz',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS arrived_at timestamptz',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS started_at timestamptz',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS completed_at timestamptz',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS returned_home_at timestamptz',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS cash_collected_aed numeric NOT NULL DEFAULT 0',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS extension_minutes integer NOT NULL DEFAULT 0',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS extension_fee_aed numeric NOT NULL DEFAULT 0',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS coupon_code text',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS discount_aed numeric NOT NULL DEFAULT 0',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS settlement_note text',
                // 定位与超时：技师到达/离开必须打点，后台可核对是否真的到场
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS address_lat double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS address_lng double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS enroute_lat double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS enroute_lng double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS arrive_lat double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS arrive_lng double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS arrive_accuracy double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS arrive_distance_m integer',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS leave_lat double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS leave_lng double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS leave_accuracy double precision',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS leave_distance_m integer',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS geo_flag text',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS overtime_minutes integer NOT NULL DEFAULT 0',
                'ALTER TABLE bookings ADD COLUMN IF NOT EXISTS overtime_fee_aed numeric NOT NULL DEFAULT 0'
            ]){
                try {
                    await db.execute(_drizzleorm.sql.raw(stmt));
                } catch (e) {
                    logger.warn(`migration skipped: ${stmt}`);
                }
            }
            // 技师 SOS 报警
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS technician_alerts (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        technician_id uuid NOT NULL,
        booking_id uuid,
        type text NOT NULL DEFAULT 'sos',
        note text,
        lat numeric,
        lng numeric,
        status text NOT NULL DEFAULT 'open',
        resolved_at timestamptz,
        _created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            // 技师提成比例（默认技师拿 60%）+ 每日现金交接对账单
            try {
                await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS commission_rate numeric NOT NULL DEFAULT 0.6`);
            } catch (e) {
                logger.warn('migration skipped: technicians.commission_rate');
            }
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS technician_settlements (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        technician_id uuid NOT NULL,
        settle_date date NOT NULL,
        orders_count integer NOT NULL DEFAULT 0,
        gross_aed numeric NOT NULL DEFAULT 0,
        cash_aed numeric NOT NULL DEFAULT 0,
        extension_aed numeric NOT NULL DEFAULT 0,
        discount_aed numeric NOT NULL DEFAULT 0,
        commission_rate numeric NOT NULL DEFAULT 0.6,
        commission_aed numeric NOT NULL DEFAULT 0,
        handover_aed numeric NOT NULL DEFAULT 0,
        status text NOT NULL DEFAULT 'submitted',
        note text,
        submitted_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        confirmed_at timestamptz,
        confirmed_by text,
        UNIQUE (technician_id, settle_date)
      )
    `);
            // 技师向平台缴费（保证金 / 平台费 / 罚款）：后台开单 → 技师转账并上传凭证 → 后台确认
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS technician_payments (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        technician_id uuid NOT NULL,
        kind text NOT NULL DEFAULT 'platform_fee',
        title text NOT NULL,
        amount_aed numeric NOT NULL DEFAULT 0,
        due_date date,
        instructions text,
        status text NOT NULL DEFAULT 'pending',
        proof_url text,
        note text,
        review_note text,
        submitted_at timestamptz,
        confirmed_at timestamptz,
        confirmed_by text,
        _created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        _updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_tech_payments_tech ON technician_payments (technician_id, status)`);
            // 报警记录：事后追责 / 假警标记
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technician_alerts ADD COLUMN IF NOT EXISTS is_false boolean NOT NULL DEFAULT false`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technician_alerts ADD COLUMN IF NOT EXISTS resolved_by text`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technician_alerts ADD COLUMN IF NOT EXISTS handle_note text`);
            // 退款记录 + 支付凭证截图
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS order_refunds (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id uuid NOT NULL,
        amount_aed numeric NOT NULL DEFAULT 0,
        method text NOT NULL DEFAULT 'ziina',
        reference text,
        reason text,
        status text NOT NULL DEFAULT 'completed',
        ziina_refund_id text,
        created_by text,
        _created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_order_refunds_order ON order_refunds (order_id)`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE order_refunds ADD COLUMN IF NOT EXISTS approved_by text`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE order_refunds ADD COLUMN IF NOT EXISTS approved_at timestamptz`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE order_refunds ADD COLUMN IF NOT EXISTS reject_reason text`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE customer_orders ADD COLUMN IF NOT EXISTS refunded_aed numeric NOT NULL DEFAULT 0`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE customer_orders ADD COLUMN IF NOT EXISTS refund_status text`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE customer_orders ADD COLUMN IF NOT EXISTS payment_proof_url text`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE customer_orders ADD COLUMN IF NOT EXISTS payment_intent_id text`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS deposit_paid boolean NOT NULL DEFAULT false`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE technicians ADD COLUMN IF NOT EXISTS blocked_for_payment boolean NOT NULL DEFAULT false`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE customers ADD COLUMN IF NOT EXISTS reset_token text`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE customers ADD COLUMN IF NOT EXISTS reset_token_expires timestamp`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE customers ADD COLUMN IF NOT EXISTS age18_confirmed_at timestamptz`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE admins ADD COLUMN IF NOT EXISTS reset_token text`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE admins ADD COLUMN IF NOT EXISTS reset_token_expires timestamp`);
            // 商品首页精选排序位（后台可挑选/排序首页展示商品）
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE products ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0`);
            // 自托管图片存储（catbox 图床不可达时的兜底，保证上传一定成功）
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS media_blobs (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        mime text NOT NULL DEFAULT 'image/jpeg',
        filename text,
        data text NOT NULL,
        size integer NOT NULL DEFAULT 0,
        _created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            // 她的衣橱（二手私物）：卖家 + 单品，后台可增删改
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS preloved_sellers (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        city text,
        cover_url text,
        bio_zh text NOT NULL DEFAULT '',
        bio_en text NOT NULL DEFAULT '',
        bio_ar text NOT NULL DEFAULT '',
        sort_order integer NOT NULL DEFAULT 0,
        is_active boolean NOT NULL DEFAULT true,
        _created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS preloved_items (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        seller_id uuid NOT NULL REFERENCES preloved_sellers(id) ON DELETE CASCADE,
        category text NOT NULL DEFAULT 'stockings',
        price numeric NOT NULL DEFAULT 0,
        currency text NOT NULL DEFAULT 'AED',
        stock integer NOT NULL DEFAULT 0,
        code text,
        code_to text,
        images text[] NOT NULL DEFAULT '{}',
        title_zh text NOT NULL DEFAULT '',
        title_en text NOT NULL DEFAULT '',
        title_ar text NOT NULL DEFAULT '',
        desc_zh text NOT NULL DEFAULT '',
        desc_en text NOT NULL DEFAULT '',
        desc_ar text NOT NULL DEFAULT '',
        specs jsonb NOT NULL DEFAULT '{}'::jsonb,
        sort_order integer NOT NULL DEFAULT 0,
        is_active boolean NOT NULL DEFAULT true,
        _created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_preloved_items_seller ON preloved_items(seller_id)`);
            // 卖家相册：多张照片，第一张作为封面（旧数据用 cover_url 兼容）
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE preloved_sellers ADD COLUMN IF NOT EXISTS photos text[] NOT NULL DEFAULT '{}'`);
            // ── Connect 交友社区（匿名资料 / 国家广场 / 私聊 / 3 句额度 / 联系方式过滤）──
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS connect_profiles (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        customer_id uuid UNIQUE REFERENCES customers(id) ON DELETE CASCADE,
        alias text NOT NULL,
        avatar_seed text NOT NULL DEFAULT '',
        country_code text NOT NULL DEFAULT 'AE',
        community text NOT NULL DEFAULT 'normal',
        gender text NOT NULL DEFAULT 'secret',
        birth_year integer,
        bio text NOT NULL DEFAULT '',
        adult_confirmed boolean NOT NULL DEFAULT false,
        is_ai boolean NOT NULL DEFAULT false,
        status text NOT NULL DEFAULT 'active',
        last_seen_at timestamptz,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE UNIQUE INDEX IF NOT EXISTS connect_one_ai_profile ON connect_profiles ((is_ai)) WHERE is_ai = true`);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_connect_profiles_place ON connect_profiles (country_code, community, last_seen_at DESC)`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS connect_rooms (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        country_code text NOT NULL,
        community text NOT NULL,
        name text NOT NULL,
        is_active boolean NOT NULL DEFAULT true,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (country_code, community)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS connect_threads (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        profile_a uuid NOT NULL REFERENCES connect_profiles(id) ON DELETE CASCADE,
        profile_b uuid NOT NULL REFERENCES connect_profiles(id) ON DELETE CASCADE,
        last_message_at timestamptz,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (profile_a, profile_b),
        CHECK (profile_a <> profile_b)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS connect_messages (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        room_id uuid REFERENCES connect_rooms(id) ON DELETE CASCADE,
        thread_id uuid REFERENCES connect_threads(id) ON DELETE CASCADE,
        sender_id uuid NOT NULL REFERENCES connect_profiles(id) ON DELETE CASCADE,
        body text NOT NULL,
        kind text NOT NULL DEFAULT 'text',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CHECK (room_id IS NOT NULL OR thread_id IS NOT NULL)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_connect_messages_room ON connect_messages (room_id, created_at DESC)`);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_connect_messages_thread ON connect_messages (thread_id, created_at ASC)`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS connect_quotas (
        profile_id uuid NOT NULL REFERENCES connect_profiles(id) ON DELETE CASCADE,
        quota_date date NOT NULL DEFAULT CURRENT_DATE,
        used integer NOT NULL DEFAULT 0,
        PRIMARY KEY (profile_id, quota_date)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS connect_reports (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        reporter_id uuid NOT NULL REFERENCES connect_profiles(id) ON DELETE CASCADE,
        target_profile_id uuid NOT NULL REFERENCES connect_profiles(id) ON DELETE CASCADE,
        message_id uuid,
        reason text NOT NULL,
        status text NOT NULL DEFAULT 'open',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_connect_reports_status ON connect_reports (status, created_at DESC)`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS connect_memberships (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        customer_id uuid NOT NULL UNIQUE REFERENCES customers(id) ON DELETE CASCADE,
        active_until timestamptz NOT NULL,
        source text NOT NULL DEFAULT 'admin',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS connect_sso_tokens (
        token text PRIMARY KEY,
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        expires_at timestamptz NOT NULL,
        used_at timestamptz,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_connect_sso_customer ON connect_sso_tokens (customer_id, expires_at DESC)`);
            // 官方 AI 迎宾账号：明确标记 AI，不使用真人照片，不伪装真人
            await db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_profiles
        (customer_id, alias, avatar_seed, country_code, community, gender, birth_year, bio, adult_confirmed, is_ai, status)
      SELECT NULL, 'Lumi', 'lumi-ai', '*', '*', 'other', 2000,
             '平台 AI 迎宾助手，不是真人。只负责欢迎和指路。', true, true, 'active'
      WHERE NOT EXISTS (SELECT 1 FROM connect_profiles WHERE is_ai = true)
    `);
            // ── AURA 缘遇：真实会员档案 / VIP / 卖家 VIP / 私信 / 订单 ──
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_profiles (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        customer_id uuid REFERENCES customers(id) ON DELETE SET NULL,
        code text NOT NULL UNIQUE,
        name_en text NOT NULL DEFAULT '',
        name_zh text NOT NULL DEFAULT '',
        age integer NOT NULL DEFAULT 0,
        gender text NOT NULL DEFAULT 'female',
        country text NOT NULL DEFAULT '',
        country_code text NOT NULL DEFAULT '',
        city text NOT NULL DEFAULT '',
        flag text NOT NULL DEFAULT '',
        role_en text NOT NULL DEFAULT '',
        role_zh text NOT NULL DEFAULT '',
        bio_en text NOT NULL DEFAULT '',
        bio_zh text NOT NULL DEFAULT '',
        photos text[] NOT NULL DEFAULT '{}',
        height_cm integer NOT NULL DEFAULT 0,
        langs text NOT NULL DEFAULT '',
        dynamic_key text NOT NULL DEFAULT 'all',
        dynamic_en text NOT NULL DEFAULT '',
        dynamic_zh text NOT NULL DEFAULT '',
        ind_en text NOT NULL DEFAULT '',
        ind_zh text NOT NULL DEFAULT '',
        tags_en text[] NOT NULL DEFAULT '{}',
        tags_zh text[] NOT NULL DEFAULT '{}',
        verified boolean NOT NULL DEFAULT false,
        vip boolean NOT NULL DEFAULT false,
        online boolean NOT NULL DEFAULT false,
        match_score integer NOT NULL DEFAULT 90,
        newest_order integer NOT NULL DEFAULT 0,
        sort_order integer NOT NULL DEFAULT 0,
        is_demo boolean NOT NULL DEFAULT false,
        status text NOT NULL DEFAULT 'active',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_aura_profiles_status ON aura_profiles (status, sort_order, newest_order DESC)`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_profiles ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_memberships (
        customer_id uuid PRIMARY KEY REFERENCES customers(id) ON DELETE CASCADE,
        tier text NOT NULL DEFAULT 'guest',
        active_until timestamptz,
        seller_tier text NOT NULL DEFAULT 'none',
        seller_active_until timestamptz,
        credits integer NOT NULL DEFAULT 0,
        super_likes integer NOT NULL DEFAULT 0,
        boosts integer NOT NULL DEFAULT 0,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_memberships ADD COLUMN IF NOT EXISTS seller_tier text NOT NULL DEFAULT 'none'`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_memberships ADD COLUMN IF NOT EXISTS seller_active_until timestamptz`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_memberships ADD COLUMN IF NOT EXISTS credits integer NOT NULL DEFAULT 0`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_memberships ADD COLUMN IF NOT EXISTS super_likes integer NOT NULL DEFAULT 0`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_memberships ADD COLUMN IF NOT EXISTS boosts integer NOT NULL DEFAULT 0`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_saves (
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        profile_id uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (customer_id, profile_id)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_blocks (
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        profile_id uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (customer_id, profile_id)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_threads (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        profile_id uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        last_message_at timestamptz,
        last_read_at timestamptz,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (customer_id, profile_id)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_aura_threads_customer ON aura_threads (customer_id, last_message_at DESC)`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_messages (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        thread_id uuid NOT NULL REFERENCES aura_threads(id) ON DELETE CASCADE,
        sender text NOT NULL,
        body text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_aura_messages_thread ON aura_messages (thread_id, created_at ASC)`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_orders (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        order_no text NOT NULL UNIQUE,
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        kind text NOT NULL,
        tier text,
        item_id uuid,
        amount_aed numeric NOT NULL DEFAULT 0,
        promo_code text,
        status text NOT NULL DEFAULT 'pending',
        provider text NOT NULL DEFAULT 'ziina',
        intent_id text,
        redirect_url text,
        paid_at timestamptz,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_aura_orders_customer ON aura_orders (customer_id, created_at DESC)`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_ledger (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        order_id uuid REFERENCES aura_orders(id) ON DELETE SET NULL,
        title text NOT NULL,
        amount_aed numeric NOT NULL DEFAULT 0,
        credits text NOT NULL DEFAULT '',
        gateway text NOT NULL DEFAULT 'Ziina',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_showcase_items (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        seller_profile_id uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        category text NOT NULL DEFAULT 'stockings',
        title_en text NOT NULL DEFAULT '',
        title_zh text NOT NULL DEFAULT '',
        desc_en text NOT NULL DEFAULT '',
        desc_zh text NOT NULL DEFAULT '',
        price_aed numeric NOT NULL DEFAULT 0,
        photos text[] NOT NULL DEFAULT '{}',
        status text NOT NULL DEFAULT 'active',
        sort_order integer NOT NULL DEFAULT 0,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_aura_showcase_status ON aura_showcase_items (status, sort_order)`);
            // ── AURA 社交关系 / 动态 / 举报 / 活动 / 互助 / 后台 ──
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_profiles ADD COLUMN IF NOT EXISTS circle text NOT NULL DEFAULT 'both'`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_profiles ADD COLUMN IF NOT EXISTS intent text NOT NULL DEFAULT 'friends'`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_profiles ADD COLUMN IF NOT EXISTS contact_type text NOT NULL DEFAULT 'wechat'`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_profiles ADD COLUMN IF NOT EXISTS contact_value text NOT NULL DEFAULT ''`);
            await db.execute((0, _drizzleorm.sql)`ALTER TABLE aura_profiles ADD COLUMN IF NOT EXISTS last_seen_at timestamptz`);
            await db.execute((0, _drizzleorm.sql)`CREATE UNIQUE INDEX IF NOT EXISTS idx_aura_profiles_customer ON aura_profiles (customer_id) WHERE customer_id IS NOT NULL`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_likes (
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        profile_id uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        kind text NOT NULL DEFAULT 'like',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (customer_id, profile_id)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_passes (
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        profile_id uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (customer_id, profile_id)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_matches (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_a uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        user_b uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        profile_a uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        profile_b uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (user_a, user_b)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_friend_requests (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        from_customer uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        to_customer uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        from_profile uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        to_profile uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        note text NOT NULL DEFAULT '',
        status text NOT NULL DEFAULT 'pending',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        responded_at timestamptz
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_aura_friend_requests_to ON aura_friend_requests (to_customer, status, created_at DESC)`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_friends (
        user_a uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        user_b uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        profile_a uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        profile_b uuid NOT NULL REFERENCES aura_profiles(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (user_a, user_b)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_reports (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        reporter_customer uuid REFERENCES customers(id) ON DELETE SET NULL,
        profile_id uuid REFERENCES aura_profiles(id) ON DELETE CASCADE,
        reason text NOT NULL,
        status text NOT NULL DEFAULT 'open',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        resolved_at timestamptz
      )
    `);
            await db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_aura_reports_status ON aura_reports (status, created_at DESC)`);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_posts (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        author_customer uuid REFERENCES customers(id) ON DELETE SET NULL,
        author_profile uuid REFERENCES aura_profiles(id) ON DELETE CASCADE,
        text_zh text NOT NULL DEFAULT '',
        text_en text NOT NULL DEFAULT '',
        mood_zh text NOT NULL DEFAULT '',
        mood_en text NOT NULL DEFAULT '',
        image text,
        images text[] NOT NULL DEFAULT '{}',
        like_count integer NOT NULL DEFAULT 0,
        status text NOT NULL DEFAULT 'active',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_post_likes (
        post_id uuid NOT NULL REFERENCES aura_posts(id) ON DELETE CASCADE,
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (post_id, customer_id)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_comments (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        post_id uuid NOT NULL REFERENCES aura_posts(id) ON DELETE CASCADE,
        author_customer uuid REFERENCES customers(id) ON DELETE SET NULL,
        author_profile uuid REFERENCES aura_profiles(id) ON DELETE CASCADE,
        body text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_event_signups (
        event_id text NOT NULL,
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (event_id, customer_id)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_aid_requests (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        author_customer uuid REFERENCES customers(id) ON DELETE SET NULL,
        author_profile uuid REFERENCES aura_profiles(id) ON DELETE CASCADE,
        title_zh text NOT NULL DEFAULT '',
        title_en text NOT NULL DEFAULT '',
        kind text NOT NULL DEFAULT 'other',
        amount numeric NOT NULL DEFAULT 0,
        story_zh text NOT NULL DEFAULT '',
        story_en text NOT NULL DEFAULT '',
        anonymous boolean NOT NULL DEFAULT false,
        status text NOT NULL DEFAULT 'pending',
        helpers integer NOT NULL DEFAULT 0,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_aid_helpers (
        request_id uuid NOT NULL REFERENCES aura_aid_requests(id) ON DELETE CASCADE,
        customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (request_id, customer_id)
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_settings (
        id integer PRIMARY KEY DEFAULT 1,
        data jsonb NOT NULL DEFAULT '{}'::jsonb,
        updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            await db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_settings (id, data)
      VALUES (1, '{"registrationOpen":true,"demoBanner":true,"vipMonthly":99,"vipQuarterly":199,"vipYearly":599,"commission":15,"payout":85}'::jsonb)
      ON CONFLICT (id) DO NOTHING
    `);
            await db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_audit (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        admin_id text NOT NULL DEFAULT '',
        action text NOT NULL,
        target text NOT NULL DEFAULT '',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
            logger.log('Auto-migration: columns ensured (..., aura_profiles, aura_likes, aura_posts, connect_profiles)');
        } catch (e) {
            logger.warn(`Auto-migration skipped: ${e?.message || e}`);
        }
    } else {
        logger.log('Auto-migration skipped: RUN_STARTUP_MIGRATIONS is not true');
    }
    // 请求体限制：商品批量导入等大 payload
    app.use((0, _express.json)({
        limit: process.env.BODY_LIMIT || '40mb'
    }));
    app.use((0, _express.urlencoded)({
        extended: true,
        limit: process.env.BODY_LIMIT || '40mb'
    }));
    // 全局 no-store：API 数据必须实时，绝不被浏览器/WebView 缓存
    app.use('/api', (_req, res, next)=>{
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        next();
    });
    // 健康检查（Render 探活用）
    app.use('/api/health', (_req, res)=>{
        res.json({
            status: 'ok',
            service: 'lumina-api',
            time: new Date().toISOString()
        });
    });
    // 跨域：仅允许正式站点与本地开发域名，禁止把任意 Origin 反射为允许来源
    const defaultAllowedOrigins = [
        'https://shop.sonikaco.com',
        'https://connect.sonikaco.com',
        'https://c.sonikaco.com',
        'https://sonikaco.com',
        'https://www.sonikaco.com',
        'https://adult-sexual-products.web.app',
        'https://adult-sexual-products.firebaseapp.com',
        'http://localhost:5173',
        'http://localhost:4173',
        'http://localhost:3000',
        'capacitor://localhost',
        'https://localhost'
    ];
    const allowedOrigins = new Set((process.env.CORS_ORIGINS || defaultAllowedOrigins.join(',')).split(',').map((origin)=>origin.trim()).filter(Boolean));
    app.enableCors({
        origin: (origin, callback)=>{
            // 无 Origin 的请求（服务端调用、健康检查、原生 WebView 部分请求）直接放行
            if (!origin || allowedOrigins.has(origin)) {
                return callback(null, true);
            }
            // Firebase Hosting 预览频道（adult-sexual-products--<channel>-<hash>.web.app）也放行，
            // 便于上线前用预览地址验收真实数据
            if (/^https:\/\/adult-sexual-products--[a-z0-9-]+\.web\.app$/.test(origin)) {
                return callback(null, true);
            }
            return callback(null, false);
        },
        credentials: true,
        methods: [
            'GET',
            'HEAD',
            'POST',
            'PUT',
            'PATCH',
            'DELETE',
            'OPTIONS'
        ],
        allowedHeaders: [
            'Content-Type',
            'Authorization',
            'x-admin-auth',
            'x-customer-auth',
            'x-requested-with'
        ]
    });
    // 全局 DTO 校验（class-validator）
    app.useGlobalPipes(new _common.ValidationPipe({
        transform: true,
        whitelist: true,
        transformOptions: {
            enableImplicitConversion: true
        }
    }));
    const host = process.env.SERVER_HOST || '0.0.0.0';
    // Render/Heroku 等平台注入 PORT；本地默认 3000
    const port = Number(process.env.PORT || process.env.SERVER_PORT || '3000');
    // 若存在前端产物则注册视图引擎（纯 API 部署时可缺省）
    const clientDist = (0, _path.join)(process.cwd(), 'dist/client');
    const fs = await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("fs")));
    if (fs.existsSync(clientDist)) {
        app.setBaseViewsDir(clientDist);
        app.setViewEngine('html');
        app.engine('html', _hbs.__express);
    }
    await app.listen(port, host);
    logger.log(`Server running on ${host}:${port}`);
    logger.log(`API endpoints ready at http://${host}:${port}/api`);
}
bootstrap();

//# sourceMappingURL=main.js.map