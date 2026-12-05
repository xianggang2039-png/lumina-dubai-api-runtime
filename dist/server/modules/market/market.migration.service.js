"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketMigrationService", {
    enumerable: true,
    get: function() {
        return MarketMigrationService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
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
let MarketMigrationService = class MarketMigrationService {
    async onModuleInit() {
        if (process.env.NODE_ENV === 'production' && process.env.RUN_STARTUP_MIGRATIONS !== 'true') {
            this.logger.log('Market migration skipped: RUN_STARTUP_MIGRATIONS is not true');
            return;
        }
        const statements = [
            {
                label: 'customers.email nullable + phone partial unique index',
                ddl: `ALTER TABLE customers ALTER COLUMN email DROP NOT NULL`
            },
            {
                label: 'customers phone partial unique index',
                ddl: `CREATE UNIQUE INDEX IF NOT EXISTS customers_phone_partial_key
               ON customers(phone) WHERE phone IS NOT NULL AND phone <> ''`
            },
            {
                label: 'market_categories',
                ddl: `CREATE TABLE IF NOT EXISTS market_categories (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          slug varchar(100) NOT NULL UNIQUE,
          name_en varchar(255) NOT NULL,
          name_zh varchar(255) NOT NULL,
          name_ar varchar(255) NOT NULL,
          icon varchar(100),
          sort_order integer NOT NULL DEFAULT 0,
          is_active boolean NOT NULL DEFAULT true,
          _created_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          _updated_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`
            },
            {
                label: 'market_posts',
                ddl: `CREATE TABLE IF NOT EXISTS market_posts (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          post_no varchar(50) NOT NULL UNIQUE,
          type varchar(10) NOT NULL DEFAULT 'supply',
          status varchar(20) NOT NULL DEFAULT 'pending',
          category_id uuid REFERENCES market_categories(id) ON DELETE SET NULL,
          title_en varchar(255) NOT NULL DEFAULT '',
          title_zh varchar(255) NOT NULL,
          title_ar varchar(255) NOT NULL DEFAULT '',
          summary_en text, summary_zh text, summary_ar text,
          description_en text, description_zh text, description_ar text,
          moq integer, unit varchar(20),
          price_cny numeric, price_min_aed numeric, price_max_aed numeric,
          sample_available boolean NOT NULL DEFAULT false,
          lead_time_days integer, origin_city varchar(100),
          target_qty integer, target_budget_aed numeric, target_delivery_date varchar(50),
          images text[] NOT NULL DEFAULT '{}',
          tags text[] NOT NULL DEFAULT '{}',
          is_escrow_eligible boolean NOT NULL DEFAULT false,
          commission_rate_bps integer NOT NULL DEFAULT 500,
          contact_name varchar(255) NOT NULL DEFAULT '',
          contact_phone varchar(50) NOT NULL,
          contact_whatsapp varchar(50), contact_wechat varchar(100), company_name varchar(255),
          phone_verified boolean NOT NULL DEFAULT false,
          view_count integer NOT NULL DEFAULT 0,
          quote_count integer NOT NULL DEFAULT 0,
          submitted_ip varchar(50),
          published_at timestamptz(3), expires_at timestamptz(3), reject_reason text,
          _created_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          _updated_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`
            },
            {
                label: 'idx_market_posts_status',
                ddl: `CREATE INDEX IF NOT EXISTS idx_market_posts_status ON market_posts(status)`
            },
            {
                label: 'idx_market_posts_type',
                ddl: `CREATE INDEX IF NOT EXISTS idx_market_posts_type ON market_posts(type)`
            },
            {
                label: 'idx_market_posts_category',
                ddl: `CREATE INDEX IF NOT EXISTS idx_market_posts_category ON market_posts(category_id)`
            },
            {
                label: 'idx_market_posts_city',
                ddl: `CREATE INDEX IF NOT EXISTS idx_market_posts_city ON market_posts(origin_city)`
            },
            {
                label: 'market_quotes',
                ddl: `CREATE TABLE IF NOT EXISTS market_quotes (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          quote_no varchar(50) NOT NULL UNIQUE,
          post_id uuid NOT NULL REFERENCES market_posts(id) ON DELETE CASCADE,
          supplier_name varchar(255) NOT NULL,
          supplier_phone varchar(50) NOT NULL,
          supplier_whatsapp varchar(50),
          unit_price_aed numeric NOT NULL DEFAULT '0',
          moq integer, lead_time_days integer, message text,
          status varchar(20) NOT NULL DEFAULT 'pending',
          escrow_order_no varchar(50),
          _created_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          _updated_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`
            },
            {
                label: 'idx_market_quotes_post',
                ddl: `CREATE INDEX IF NOT EXISTS idx_market_quotes_post ON market_quotes(post_id)`
            },
            {
                label: 'idx_market_quotes_status',
                ddl: `CREATE INDEX IF NOT EXISTS idx_market_quotes_status ON market_quotes(status)`
            },
            {
                label: 'escrow_orders',
                ddl: `CREATE TABLE IF NOT EXISTS escrow_orders (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_no varchar(50) NOT NULL UNIQUE,
          post_id uuid REFERENCES market_posts(id) ON DELETE SET NULL,
          post_no varchar(50),
          type varchar(10) NOT NULL DEFAULT 'supply',
          buyer_name varchar(255) NOT NULL,
          buyer_phone varchar(50) NOT NULL,
          buyer_whatsapp varchar(50),
          seller_name varchar(255) NOT NULL,
          seller_phone varchar(50) NOT NULL,
          seller_company varchar(255),
          goods_title_zh varchar(255) NOT NULL,
          goods_title_en varchar(255), goods_title_ar varchar(255),
          quantity integer NOT NULL DEFAULT 1, unit varchar(20),
          unit_price_aed numeric NOT NULL DEFAULT '0',
          goods_amount_aed numeric NOT NULL DEFAULT '0',
          shipping_fee_aed numeric NOT NULL DEFAULT '0',
          escrow_fee_aed numeric NOT NULL DEFAULT '0',
          escrow_amount_aed numeric NOT NULL DEFAULT '0',
          commission_rate_bps integer NOT NULL DEFAULT 500,
          commission_aed numeric NOT NULL DEFAULT '0',
          seller_payout_aed numeric NOT NULL DEFAULT '0',
          status varchar(20) NOT NULL DEFAULT 'created',
          payment_status varchar(20) NOT NULL DEFAULT 'unpaid',
          payment_provider varchar(50), payment_ref varchar(255),
          carrier varchar(100), tracking_no varchar(100),
          inspection_days integer NOT NULL DEFAULT 7,
          auto_release_at timestamptz(3), released_at timestamptz(3), refunded_at timestamptz(3),
          _created_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          _updated_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`
            },
            {
                label: 'idx_escrow_orders_status',
                ddl: `CREATE INDEX IF NOT EXISTS idx_escrow_orders_status ON escrow_orders(status)`
            },
            {
                label: 'idx_escrow_orders_buyer',
                ddl: `CREATE INDEX IF NOT EXISTS idx_escrow_orders_buyer ON escrow_orders(buyer_phone)`
            },
            {
                label: 'idx_escrow_orders_seller',
                ddl: `CREATE INDEX IF NOT EXISTS idx_escrow_orders_seller ON escrow_orders(seller_phone)`
            },
            {
                label: 'escrow_events',
                ddl: `CREATE TABLE IF NOT EXISTS escrow_events (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_id uuid NOT NULL REFERENCES escrow_orders(id) ON DELETE CASCADE,
          status varchar(20) NOT NULL,
          actor varchar(10) NOT NULL DEFAULT 'platform',
          note text,
          _created_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`
            },
            {
                label: 'idx_escrow_events_order',
                ddl: `CREATE INDEX IF NOT EXISTS idx_escrow_events_order ON escrow_events(order_id)`
            },
            {
                label: 'escrow_disputes',
                ddl: `CREATE TABLE IF NOT EXISTS escrow_disputes (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_id uuid NOT NULL REFERENCES escrow_orders(id) ON DELETE CASCADE,
          reason text NOT NULL,
          evidence text[] NOT NULL DEFAULT '{}',
          status varchar(20) NOT NULL DEFAULT 'open',
          resolution_note text,
          refund_amount_aed numeric,
          resolved_at timestamptz(3),
          _created_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          _updated_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`
            },
            {
                label: 'idx_escrow_disputes_order',
                ddl: `CREATE INDEX IF NOT EXISTS idx_escrow_disputes_order ON escrow_disputes(order_id)`
            },
            {
                label: 'idx_escrow_disputes_status',
                ddl: `CREATE INDEX IF NOT EXISTS idx_escrow_disputes_status ON escrow_disputes(status)`
            },
            {
                label: 'commission_ledger',
                ddl: `CREATE TABLE IF NOT EXISTS commission_ledger (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_id uuid REFERENCES escrow_orders(id) ON DELETE SET NULL,
          order_no varchar(50),
          entry_type varchar(30) NOT NULL,
          amount_aed numeric NOT NULL DEFAULT '0',
          rate_bps integer NOT NULL DEFAULT 0,
          status varchar(20) NOT NULL DEFAULT 'pending',
          note text,
          settled_at timestamptz(3),
          _created_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`
            },
            {
                label: 'idx_ledger_order',
                ddl: `CREATE INDEX IF NOT EXISTS idx_ledger_order ON commission_ledger(order_id)`
            },
            {
                label: 'idx_ledger_type',
                ddl: `CREATE INDEX IF NOT EXISTS idx_ledger_type ON commission_ledger(entry_type)`
            },
            {
                label: 'idx_ledger_status',
                ddl: `CREATE INDEX IF NOT EXISTS idx_ledger_status ON commission_ledger(status)`
            },
            {
                label: 'phone_otps',
                ddl: `CREATE TABLE IF NOT EXISTS phone_otps (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          request_id varchar(64) NOT NULL UNIQUE,
          phone varchar(50) NOT NULL,
          code_hash varchar(128) NOT NULL,
          purpose varchar(20) NOT NULL DEFAULT 'publish',
          channel varchar(10) NOT NULL DEFAULT 'whatsapp',
          attempts integer NOT NULL DEFAULT 0,
          delivered boolean NOT NULL DEFAULT false,
          fallback varchar(30),
          expires_at timestamptz(3) NOT NULL,
          consumed_at timestamptz(3),
          _created_at timestamptz(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`
            },
            {
                label: 'idx_phone_otps_phone',
                ddl: `CREATE INDEX IF NOT EXISTS idx_phone_otps_phone ON phone_otps(phone)`
            },
            // 优惠券发券 500（Postgres 42703）：drizzle 的 coupon_grants schema 带审计列，
            // 线上建表时漏了，定向发券 insert 直接报列不存在。这里补上，启动即自愈。
            {
                label: 'coupon_grants _created_by',
                ddl: `ALTER TABLE coupon_grants ADD COLUMN IF NOT EXISTS "_created_by" uuid`
            },
            {
                label: 'coupon_grants _updated_by',
                ddl: `ALTER TABLE coupon_grants ADD COLUMN IF NOT EXISTS "_updated_by" uuid`
            }
        ];
        for (const stmt of statements){
            try {
                await this.db.execute(_drizzleorm.sql.raw(stmt.ddl));
            } catch (e) {
                // 迁移失败只记录，不阻断启动（线上 Render 无人工介入）
                this.logger.warn(`Market migration skipped [${stmt.label}]: ${e instanceof Error ? e.message : String(e)}`);
            }
        }
        this.logger.log('Market marketplace schema ensured (idempotent)');
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(MarketMigrationService.name);
    }
};
MarketMigrationService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], MarketMigrationService);

//# sourceMappingURL=market.migration.service.js.map