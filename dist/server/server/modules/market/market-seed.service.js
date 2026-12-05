"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketSeedService", {
    enumerable: true,
    get: function() {
        return MarketSeedService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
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
let MarketSeedService = class MarketSeedService {
    async onModuleInit() {
        if (process.env.NODE_ENV === 'production' && process.env.RUN_STARTUP_MIGRATIONS !== 'true') {
            this.logger.log('Market seed skipped: RUN_STARTUP_MIGRATIONS is not true');
            return;
        }
        try {
            await this.seedCategories();
            await this.seedPosts();
            await this.seedSampleEscrow();
            this.logger.log('Market seed ensured (idempotent)');
        } catch (e) {
            this.logger.warn(`Market seed skipped: ${e instanceof Error ? e.message : String(e)}`);
        }
    }
    async seedCategories() {
        const categories = [
            {
                slug: 'electronics',
                nameEn: 'Consumer Electronics',
                nameZh: '消费电子',
                nameAr: 'إلكترونيات استهلاكية',
                icon: 'smartphone',
                sortOrder: 1
            },
            {
                slug: 'home',
                nameEn: 'Home & Daily Use',
                nameZh: '家居日用',
                nameAr: 'مستلزمات منزلية',
                icon: 'home',
                sortOrder: 2
            },
            {
                slug: 'apparel',
                nameEn: 'Apparel & Footwear',
                nameZh: '服装鞋帽',
                nameAr: 'ملابس وأحذية',
                icon: 'shirt',
                sortOrder: 3
            },
            {
                slug: 'beauty',
                nameEn: 'Beauty & Personal Care',
                nameZh: '美妆个护',
                nameAr: 'مستحضرات تجميل',
                icon: 'sparkles',
                sortOrder: 4
            },
            {
                slug: 'hardware',
                nameEn: 'Hardware Tools',
                nameZh: '五金工具',
                nameAr: 'أدوات معدنية',
                icon: 'wrench',
                sortOrder: 5
            },
            {
                slug: 'auto',
                nameEn: 'Auto Parts',
                nameZh: '汽车配件',
                nameAr: 'قطع غيار سيارات',
                icon: 'car',
                sortOrder: 6
            }
        ];
        const idMap = {};
        for (const c of categories){
            const existing = await this.db.select({
                id: _schema.marketCategories.id
            }).from(_schema.marketCategories).where((0, _drizzleorm.eq)(_schema.marketCategories.slug, c.slug)).limit(1);
            if (existing.length > 0) {
                idMap[c.slug] = existing[0].id;
                continue;
            }
            const inserted = await this.db.insert(_schema.marketCategories).values(c).returning({
                id: _schema.marketCategories.id
            });
            idMap[c.slug] = inserted[0].id;
        }
        return idMap;
    }
    async seedPosts() {
        const cat = await this.seedCategories();
        const now = new Date();
        const expiresAt = new Date(now.getTime() + _marketplaceinterface.DEFAULT_POST_TTL_DAYS * 24 * 60 * 60 * 1000);
        const supplySeed = [
            {
                postNo: 'S-2026-0001',
                categorySlug: 'electronics',
                originCity: '深圳',
                titleZh: '无线蓝牙耳机 入耳式降噪 批量供货',
                titleEn: 'Wireless TWS Earbuds Noise Cancelling Bulk Supply',
                titleAr: 'سماعات لاسلكية TWS عازلة للضوضاء بالجملة',
                moq: 500,
                unit: '件',
                priceCny: '28.50',
                priceMinAed: '18.00',
                priceMaxAed: '26.00',
                leadTimeDays: 12,
                images: [
                    'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80'
                ],
                tags: [
                    '耳机',
                    'TWS',
                    '降噪'
                ],
                sampleAvailable: true,
                isEscrowEligible: true,
                contactName: '深圳华强北贸易部',
                contactPhone: '+8613800138001',
                companyName: 'Shenzhen Soundlink Electronics Co., Ltd.'
            },
            {
                postNo: 'S-2026-0002',
                categorySlug: 'electronics',
                originCity: '深圳',
                titleZh: '智能手机钢化玻璃保护膜 全套型号',
                titleEn: 'Tempered Glass Screen Protector Full Models',
                titleAr: 'واقي شاشة زجاجي مقوى لجميع الموديلات',
                moq: 1000,
                unit: '件',
                priceCny: '1.20',
                priceMinAed: '0.80',
                priceMaxAed: '1.50',
                leadTimeDays: 7,
                images: [
                    'https://images.unsplash.com/photo-1511707171634-5f84edd65607?w=800&q=80'
                ],
                tags: [
                    '配件',
                    '保护膜'
                ],
                sampleAvailable: true,
                isEscrowEligible: true,
                contactName: '深圳数码配件仓',
                contactPhone: '+8613800138002',
                companyName: 'Shenzhen Guard Film Factory'
            },
            {
                postNo: 'S-2026-0003',
                categorySlug: 'home',
                originCity: '义乌',
                titleZh: '北欧风厨房储物罐 密封食品级套装',
                titleEn: 'Nordic Sealed Kitchen Storage Jars Set',
                titleAr: 'مجموعة برطمانات تخزين محكمة الإغلاق',
                moq: 300,
                unit: '套',
                priceCny: '15.80',
                priceMinAed: '10.00',
                priceMaxAed: '16.00',
                leadTimeDays: 10,
                images: [
                    'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80'
                ],
                tags: [
                    '收纳',
                    '厨房'
                ],
                sampleAvailable: true,
                isEscrowEligible: false,
                contactName: '义乌日用品商行',
                contactPhone: '+8613800138003',
                companyName: 'Yiwu Home Daily Goods Co.'
            },
            {
                postNo: 'S-2026-0004',
                categorySlug: 'home',
                originCity: '义乌',
                titleZh: '纯棉毛巾 素色加厚 批发定制logo',
                titleEn: 'Pure Cotton Thick Towels Wholesale Custom Logo',
                titleAr: 'مناشف قطنية سميكة بالجملة مع شعار مخصص',
                moq: 500,
                unit: '条',
                priceCny: '6.50',
                priceMinAed: '4.00',
                priceMaxAed: '7.00',
                leadTimeDays: 15,
                images: [
                    'https://images.unsplash.com/photo-1586023495168-9b3dd622751d?w=800&q=80'
                ],
                tags: [
                    '毛巾',
                    '棉纺'
                ],
                sampleAvailable: true,
                isEscrowEligible: false,
                contactName: '义乌针织品市场',
                contactPhone: '+8613800138004',
                companyName: 'Yiwu Textile Mill'
            },
            {
                postNo: 'S-2026-0005',
                categorySlug: 'apparel',
                originCity: '广州',
                titleZh: '夏季女士连衣裙 雪纺宽松款 工厂直供',
                titleEn: 'Women Chiffon Summer Dress Loose Fit Factory Direct',
                titleAr: 'فساتين نسائية صيفية شيفون فضفاضة',
                moq: 200,
                unit: '件',
                priceCny: '32.00',
                priceMinAed: '20.00',
                priceMaxAed: '35.00',
                leadTimeDays: 18,
                images: [
                    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80'
                ],
                tags: [
                    '女装',
                    '连衣裙'
                ],
                sampleAvailable: true,
                isEscrowEligible: true,
                contactName: '广州服饰批发档口',
                contactPhone: '+8613800138005',
                companyName: 'Guangzhou Apparel Factory'
            },
            {
                postNo: 'S-2026-0006',
                categorySlug: 'apparel',
                originCity: '广州',
                titleZh: '轻便运动鞋 男女同款 透气网面',
                titleEn: 'Lightweight Breathable Sneakers Unisex',
                titleAr: 'أحذية رياضية خفيفة وجيدة التهوية',
                moq: 300,
                unit: '双',
                priceCny: '45.00',
                priceMinAed: '28.00',
                priceMaxAed: '42.00',
                leadTimeDays: 20,
                images: [
                    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'
                ],
                tags: [
                    '鞋类',
                    '运动鞋'
                ],
                sampleAvailable: false,
                isEscrowEligible: true,
                contactName: '广州鞋城供货部',
                contactPhone: '+8613800138006',
                companyName: 'Guangzhou Footwear Co.'
            },
            {
                postNo: 'S-2026-0007',
                categorySlug: 'beauty',
                originCity: '广州',
                titleZh: '玻尿酸保湿面霜  OEM/ODM 贴牌',
                titleEn: 'Hyaluronic Acid Moisturizing Cream OEM/ODM',
                titleAr: 'كريم مرطب بحمض الهيالورونيك تصنيع خاص',
                moq: 1000,
                unit: '瓶',
                priceCny: '9.80',
                priceMinAed: '6.00',
                priceMaxAed: '11.00',
                leadTimeDays: 25,
                images: [
                    'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80'
                ],
                tags: [
                    '护肤',
                    'OEM'
                ],
                sampleAvailable: true,
                isEscrowEligible: true,
                contactName: '广州美妆代工厂',
                contactPhone: '+8613800138007',
                companyName: 'Guangzhou Beauty Lab'
            },
            {
                postNo: 'S-2026-0008',
                categorySlug: 'beauty',
                originCity: '义乌',
                titleZh: '彩妆刷套装 便携化妆刷 12 支装',
                titleEn: '12-Piece Portable Makeup Brush Set',
                titleAr: 'طقم فرش مكياج 12 قطعة محمول',
                moq: 500,
                unit: '套',
                priceCny: '12.50',
                priceMinAed: '8.00',
                priceMaxAed: '13.00',
                leadTimeDays: 12,
                images: [
                    'https://images.unsplash.com/photo-1596462534095-3712ab84cdea?w=800&q=80'
                ],
                tags: [
                    '彩妆工具'
                ],
                sampleAvailable: true,
                isEscrowEligible: false,
                contactName: '义乌美妆工具城',
                contactPhone: '+8613800138008',
                companyName: 'Yiwu Beauty Tools Co.'
            },
            {
                postNo: 'S-2026-0009',
                categorySlug: 'hardware',
                originCity: '佛山',
                titleZh: '家用手动工具套装 铬钒钢 多功能',
                titleEn: 'Chrome Vanadium Steel Household Tool Set',
                titleAr: 'طقم أدوات منزلي متعدد الاستخدامات',
                moq: 200,
                unit: '套',
                priceCny: '58.00',
                priceMinAed: '36.00',
                priceMaxAed: '55.00',
                leadTimeDays: 15,
                images: [
                    'https://images.unsplash.com/photo-1581578731548-bf5fe059798b?w=800&q=80'
                ],
                tags: [
                    '工具',
                    '五金'
                ],
                sampleAvailable: false,
                isEscrowEligible: true,
                contactName: '佛山五金制品厂',
                contactPhone: '+8613800138009',
                companyName: 'Foshan Hardware Works'
            },
            {
                postNo: 'S-2026-0010',
                categorySlug: 'auto',
                originCity: '佛山',
                titleZh: '汽车雨刮器 无骨通用型 一对装',
                titleEn: 'Beam Wiper Blades Universal Pair',
                titleAr: 'مساحات زجاج أمامية بلا هيكل عامة',
                moq: 400,
                unit: '对',
                priceCny: '11.00',
                priceMinAed: '7.00',
                priceMaxAed: '12.00',
                leadTimeDays: 10,
                images: [
                    'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80'
                ],
                tags: [
                    '汽配',
                    '易损件'
                ],
                sampleAvailable: true,
                isEscrowEligible: true,
                contactName: '佛山汽配城',
                contactPhone: '+8613800138010',
                companyName: 'Foshan Auto Parts Co.'
            }
        ];
        const demandSeed = [
            {
                postNo: 'D-2026-0001',
                categorySlug: 'electronics',
                titleZh: '求购：无线蓝牙耳机 5000 套 销往阿曼',
                titleEn: 'RFQ: 5000 sets TWS earbuds for Oman market',
                titleAr: 'طلب شراء: 5000 سماعة TWS لسوق عمان',
                targetQty: 5000,
                targetBudgetAed: '90000',
                targetDeliveryDate: '2026-12-25',
                images: [
                    'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80'
                ],
                tags: [
                    '大批量',
                    '阿曼'
                ],
                contactName: 'Muscat Trading LLC',
                contactPhone: '+96891000001',
                companyName: 'Muscat General Trading'
            },
            {
                postNo: 'D-2026-0002',
                categorySlug: 'home',
                titleZh: '求购：密封储物罐 2000 套 本地商超补货',
                titleEn: 'RFQ: 2000 sealed storage jar sets for supermarket',
                titleAr: 'طلب شراء: 2000 طقم برطمانات تخزين',
                targetQty: 2000,
                targetBudgetAed: '24000',
                targetDeliveryDate: '2027-01-10',
                images: [
                    'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80'
                ],
                tags: [
                    '商超补货'
                ],
                contactName: 'Dubai Home Retail',
                contactPhone: '+971529350101',
                companyName: 'Dubai Home Retail LLC'
            },
            {
                postNo: 'D-2026-0003',
                categorySlug: 'apparel',
                titleZh: '求购：夏季女士连衣裙 800 件 多尺码混批',
                titleEn: 'RFQ: 800 women summer dresses mixed sizes',
                titleAr: 'طلب شراء: 800 فستان نسائي صيفي مقاسات مختلطة',
                targetQty: 800,
                targetBudgetAed: '22000',
                targetDeliveryDate: '2027-01-20',
                images: [
                    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80'
                ],
                tags: [
                    '女装',
                    '混批'
                ],
                contactName: 'Abu Dhabi Fashion Buyer',
                contactPhone: '+971529350102',
                companyName: 'AD Fashion Trading'
            },
            {
                postNo: 'D-2026-0004',
                categorySlug: 'hardware',
                titleZh: '求购：手动工具套装 300 套 工程配套',
                titleEn: 'RFQ: 300 household tool sets for project supply',
                titleAr: 'طلب شراء: 300 طقم أدوات لمشروع هندسي',
                targetQty: 300,
                targetBudgetAed: '18000',
                targetDeliveryDate: '2027-02-01',
                images: [
                    'https://images.unsplash.com/photo-1581578731548-bf5fe059798b?w=800&q=80'
                ],
                tags: [
                    '工程配套'
                ],
                contactName: 'Salalah Contractor',
                contactPhone: '+96891000002',
                companyName: 'Salalah Construction Supply'
            }
        ];
        for (const p of [
            ...supplySeed,
            ...demandSeed
        ]){
            const existing = await this.db.select({
                id: _schema.marketPosts.id
            }).from(_schema.marketPosts).where((0, _drizzleorm.eq)(_schema.marketPosts.postNo, p.postNo)).limit(1);
            if (existing.length > 0) continue;
            const isSupply = p.postNo.startsWith('S-');
            await this.db.insert(_schema.marketPosts).values({
                postNo: p.postNo,
                type: isSupply ? 'supply' : 'demand',
                status: 'approved',
                categoryId: cat[p.categorySlug] ?? null,
                titleEn: p.titleEn,
                titleZh: p.titleZh,
                titleAr: p.titleAr,
                moq: isSupply ? p.moq : null,
                unit: isSupply ? p.unit : null,
                priceCny: isSupply ? p.priceCny : null,
                priceMinAed: isSupply ? p.priceMinAed : null,
                priceMaxAed: isSupply ? p.priceMaxAed : null,
                sampleAvailable: isSupply ? p.sampleAvailable : false,
                leadTimeDays: isSupply ? p.leadTimeDays : null,
                originCity: isSupply ? p.originCity : null,
                targetQty: !isSupply ? p.targetQty : null,
                targetBudgetAed: !isSupply ? p.targetBudgetAed : null,
                targetDeliveryDate: !isSupply ? p.targetDeliveryDate : null,
                images: p.images,
                tags: p.tags,
                isEscrowEligible: 'isEscrowEligible' in p ? Boolean(p.isEscrowEligible) : false,
                commissionRateBps: 500,
                contactName: p.contactName,
                contactPhone: p.contactPhone,
                companyName: p.companyName,
                phoneVerified: true,
                publishedAt: now,
                expiresAt
            });
        }
    }
    async seedSampleEscrow() {
        const orderNo = 'ESC-2026-0001';
        const existing = await this.db.select({
            id: _schema.escrowOrders.id
        }).from(_schema.escrowOrders).where((0, _drizzleorm.eq)(_schema.escrowOrders.orderNo, orderNo)).limit(1);
        if (existing.length > 0) return;
        // 货款 1200 AED + 运费 80 AED，5% 佣金 → 佣金 60.00，卖家应得 1220.00
        const money = (0, _money.computeEscrowMoney)(1200, 80, 0, 500);
        const inserted = await this.db.insert(_schema.escrowOrders).values({
            orderNo,
            postId: null,
            postNo: 'S-2026-0001',
            type: 'supply',
            buyerName: 'Muscat Buyer',
            buyerPhone: '+96891000001',
            buyerWhatsapp: '+96891000001',
            sellerName: '深圳华强北贸易部',
            sellerPhone: '+8613800138001',
            sellerCompany: 'Shenzhen Soundlink Electronics Co., Ltd.',
            goodsTitleZh: '无线蓝牙耳机 入耳式降噪 批量供货（样品单）',
            goodsTitleEn: 'Wireless TWS Earbuds Noise Cancelling (sample order)',
            goodsTitleAr: 'سماعات لاسلكية TWS (طلب تجريبي)',
            quantity: 1,
            unit: '批',
            unitPriceAed: money.goodsAmountAed,
            goodsAmountAed: money.goodsAmountAed,
            shippingFeeAed: money.shippingFeeAed,
            escrowFeeAed: money.escrowFeeAed,
            escrowAmountAed: money.escrowAmountAed,
            commissionRateBps: 500,
            commissionAed: money.commissionAed,
            sellerPayoutAed: money.sellerPayoutAed,
            status: 'funds_held',
            paymentStatus: 'held',
            paymentProvider: 'ziina',
            inspectionDays: _marketplaceinterface.DEFAULT_INSPECTION_DAYS
        }).returning({
            id: _schema.escrowOrders.id
        });
        const orderId = inserted[0].id;
        await this.db.insert(_schema.escrowEvents).values([
            {
                orderId,
                status: 'created',
                actor: 'system',
                note: '示例担保单已创建'
            },
            {
                orderId,
                status: 'awaiting_payment',
                actor: 'system',
                note: '等待买家托管货款'
            },
            {
                orderId,
                status: 'funds_held',
                actor: 'platform',
                note: '示例：货款已托管，等待供应商发货'
            }
        ]);
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(MarketSeedService.name);
    }
};
MarketSeedService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], MarketSeedService);

//# sourceMappingURL=market-seed.service.js.map