"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PrelovedService", {
    enumerable: true,
    get: function() {
        return PrelovedService;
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
const ITEM_FIELDS = (0, _drizzleorm.sql)`
  i.id,
  i.seller_id,
  i.category,
  i.price,
  i.currency,
  i.stock,
  i.code,
  i.code_to,
  i.images,
  i.title_zh,
  i.title_en,
  i.title_ar,
  i.desc_zh,
  i.desc_en,
  i.desc_ar,
  i.specs,
  i.sort_order,
  i.is_active
`;
function mapItem(r) {
    let specs = {};
    const raw = r.specs;
    if (raw && typeof raw === 'object') specs = raw;
    else if (typeof raw === 'string') {
        try {
            specs = JSON.parse(raw);
        } catch  {
            specs = {};
        }
    }
    return {
        id: r.id,
        category: r.category || 'stockings',
        price: Number(r.price) || 0,
        currency: r.currency || 'AED',
        stock: Number(r.stock) || 0,
        code: r.code || null,
        codeTo: r.code_to || null,
        images: Array.isArray(r.images) ? r.images : [],
        title: {
            zh: r.title_zh || '',
            en: r.title_en || '',
            ar: r.title_ar || ''
        },
        desc: {
            zh: r.desc_zh || '',
            en: r.desc_en || '',
            ar: r.desc_ar || ''
        },
        specs,
        sortOrder: Number(r.sort_order) || 0,
        isActive: r.is_active !== false
    };
}
function mapSeller(r, items) {
    return {
        id: r.id,
        name: r.name || '',
        city: r.city || '',
        cover: r.cover_url || Array.isArray(r.photos) && r.photos[0] || '',
        photos: Array.isArray(r.photos) && r.photos.length ? r.photos : r.cover_url ? [
            r.cover_url
        ] : [],
        bio: {
            zh: r.bio_zh || '',
            en: r.bio_en || '',
            ar: r.bio_ar || ''
        },
        sortOrder: Number(r.sort_order) || 0,
        isActive: r.is_active !== false,
        items
    };
}
/** Postgres text[] 安全构造：空数组也要合法，不能用 (a,b)::text[] */ const ITEM_FIELDS_RETURNING = (0, _drizzleorm.sql)`
  id, seller_id, category, price, currency, stock, code, code_to, images,
  title_zh, title_en, title_ar, desc_zh, desc_en, desc_ar, specs, sort_order, is_active
`;
function pgTextArray(list) {
    if (!list.length) return (0, _drizzleorm.sql)`ARRAY[]::text[]`;
    return (0, _drizzleorm.sql)`ARRAY[${_drizzleorm.sql.join(list.map((x)=>(0, _drizzleorm.sql)`${x}`), (0, _drizzleorm.sql)`, `)}]::text[]`;
}
function specsInput(value) {
    if (!value || typeof value !== 'object') return {};
    const out = {};
    for (const [k, v] of Object.entries(value)){
        const key = String(k).trim();
        if (!key) continue;
        const list = Array.isArray(v) ? v.map((x)=>String(x).trim()).filter(Boolean) : String(v).split(/[,，\n]/).map((x)=>x.trim()).filter(Boolean);
        if (list.length) out[key] = list;
    }
    return out;
}
let PrelovedService = class PrelovedService {
    /** 公开：只返回启用中的卖家与单品，按 sort_order 升序 */ async listPublic() {
        const sellers = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, name, city, cover_url, photos, bio_zh, bio_en, bio_ar, sort_order, is_active
      FROM preloved_sellers
      WHERE is_active = true
      ORDER BY sort_order ASC, _created_at DESC
    `);
        const items = await this.db.execute((0, _drizzleorm.sql)`
      SELECT ${ITEM_FIELDS}
      FROM preloved_items i
      WHERE i.is_active = true
      ORDER BY i.sort_order ASC, i._created_at DESC
    `);
        const bySeller = new Map();
        for (const row of items){
            const list = bySeller.get(row.seller_id) || [];
            list.push(mapItem(row));
            bySeller.set(row.seller_id, list);
        }
        return sellers.map((s)=>mapSeller(s, bySeller.get(s.id) || [])).filter((s)=>s.items.length > 0);
    }
    /** 后台：含下架数据 */ async adminList() {
        const sellers = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, name, city, cover_url, photos, bio_zh, bio_en, bio_ar, sort_order, is_active
      FROM preloved_sellers
      ORDER BY sort_order ASC, _created_at DESC
    `);
        const items = await this.db.execute((0, _drizzleorm.sql)`
      SELECT ${ITEM_FIELDS}
      FROM preloved_items i
      ORDER BY i.sort_order ASC, i._created_at DESC
    `);
        const bySeller = new Map();
        for (const row of items){
            const list = bySeller.get(row.seller_id) || [];
            list.push(mapItem(row));
            bySeller.set(row.seller_id, list);
        }
        return sellers.map((s)=>mapSeller(s, bySeller.get(s.id) || []));
    }
    // ── 卖家 ────────────────────────────────────────────────
    async createSeller(dto) {
        // 名字不做硬校验：先建档案，名字可以之后再补
        const name = String(dto.name || '').trim() || '她的衣橱';
        const photos = Array.isArray(dto.photos) ? dto.photos.map((x)=>String(x).trim()).filter(Boolean) : [];
        const cover = String(dto.cover || dto.coverUrl || photos[0] || '').trim() || null;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO preloved_sellers (name, city, cover_url, photos, bio_zh, bio_en, bio_ar, sort_order, is_active)
      VALUES (
        ${name},
        ${String(dto.city || '').trim() || null},
        ${cover},
        ${pgTextArray(photos)},
        ${String(dto.bio?.zh || '')},
        ${String(dto.bio?.en || '')},
        ${String(dto.bio?.ar || '')},
        ${Number(dto.sortOrder ?? dto.sort_order ?? 0)},
        ${dto.isActive !== false}
      )
      RETURNING id, name, city, cover_url, photos, bio_zh, bio_en, bio_ar, sort_order, is_active
    `);
        return mapSeller(rows[0], []);
    }
    async updateSeller(id, dto) {
        const sets = [];
        if (dto.name !== undefined) {
            const name = String(dto.name).trim();
            if (name) sets.push((0, _drizzleorm.sql)`name = ${name}`);
        }
        if (dto.city !== undefined) sets.push((0, _drizzleorm.sql)`city = ${String(dto.city || '').trim() || null}`);
        if (dto.cover !== undefined || dto.coverUrl !== undefined) sets.push((0, _drizzleorm.sql)`cover_url = ${String(dto.cover ?? dto.coverUrl ?? '').trim() || null}`);
        if (dto.photos !== undefined) {
            const photos = Array.isArray(dto.photos) ? dto.photos.map((x)=>String(x).trim()).filter(Boolean) : [];
            sets.push((0, _drizzleorm.sql)`photos = ${pgTextArray(photos)}`);
            // 首张自动作为封面；若这次没传 cover，就用首张（同一列不能赋值两次）
            if (dto.cover === undefined && dto.coverUrl === undefined) {
                sets.push((0, _drizzleorm.sql)`cover_url = ${photos[0] || null}`);
            }
        }
        if (dto.bio !== undefined) {
            sets.push((0, _drizzleorm.sql)`bio_zh = ${String(dto.bio?.zh || '')}`);
            sets.push((0, _drizzleorm.sql)`bio_en = ${String(dto.bio?.en || '')}`);
            sets.push((0, _drizzleorm.sql)`bio_ar = ${String(dto.bio?.ar || '')}`);
        }
        if (dto.sortOrder !== undefined || dto.sort_order !== undefined) sets.push((0, _drizzleorm.sql)`sort_order = ${Number(dto.sortOrder ?? dto.sort_order)}`);
        if (dto.isActive !== undefined) sets.push((0, _drizzleorm.sql)`is_active = ${!!dto.isActive}`);
        if (!sets.length) throw new _common.BadRequestException('没有需要更新的字段');
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      UPDATE preloved_sellers SET ${_drizzleorm.sql.join(sets, (0, _drizzleorm.sql)`, `)} WHERE id = ${id}
      RETURNING id, name, city, cover_url, photos, bio_zh, bio_en, bio_ar, sort_order, is_active
    `);
        if (!rows.length) throw new _common.NotFoundException('卖家不存在');
        return mapSeller(rows[0], []);
    }
    async deleteSeller(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`DELETE FROM preloved_sellers WHERE id = ${id} RETURNING id`);
        if (!rows.length) throw new _common.NotFoundException('卖家不存在');
    }
    /**
   * 根据卖家本人 + 她已上架的单品，生成三语简介。
   * 有货就说清楚品类与价位，没货就说“整理中”，绝不写死假信息。
   */ async generateSellerBio(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, name, city FROM preloved_sellers WHERE id = ${id} LIMIT 1`);
        if (!rows.length) throw new _common.NotFoundException('卖家不存在');
        const seller = rows[0];
        const items = await this.db.execute((0, _drizzleorm.sql)`SELECT category, price FROM preloved_items WHERE seller_id = ${id} AND is_active = true`);
        const CAT = {
            stockings: '丝袜',
            panties: '内裤',
            bra: '内衣胸罩',
            lingerie: '内衣套装'
        };
        const CAT_EN = {
            stockings: 'stockings',
            panties: 'panties',
            bra: 'bras',
            lingerie: 'lingerie sets'
        };
        const counts = new Map();
        let min = Infinity;
        let max = 0;
        for (const it of items){
            const c = String(it.category || 'stockings');
            counts.set(c, (counts.get(c) || 0) + 1);
            const p = Number(it.price) || 0;
            if (p > 0) {
                min = Math.min(min, p);
                max = Math.max(max, p);
            }
        }
        const name = seller.name || '我';
        const city = seller.city ? String(seller.city) : '';
        const n = items.length;
        const zhCats = [
            ...counts.keys()
        ].map((c)=>CAT[c] || c).join('、');
        const enCats = [
            ...counts.keys()
        ].map((c)=>CAT_EN[c] || c).join(', ');
        const priceZh = min !== Infinity ? `，价位 AED ${min}–${max}` : '';
        const priceEn = min !== Infinity ? `, priced AED ${min}–${max}` : '';
        const zh = n ? `${name}${city ? `，常驻${city}` : ''}。衣橱里目前有 ${n} 件私藏，主打${zhCats}${priceZh}。都是本人日常自用、逐件清洗消毒后独立密封，照片为实物直出，不修图。同城可当面交接，外地可寄。想要什么款式、尺码直接问我，我会按你的喜好帮你挑。` : `${name}${city ? `，常驻${city}` : ''}。衣橱正在整理上架，丝袜、内衣胸罩这类私物会陆续更新，都是本人自用、清洗消毒后独立密封，实物直出不修图。想找的款式可以先告诉我，上架后第一时间通知你。`;
        const en = n ? `${name}${city ? `, based in ${city}` : ''}. ${n} pieces in my closet right now — mostly ${enCats}${priceEn}. All personally worn, washed and sanitised, then sealed individually; photos are the actual items, unretouched. Local hand-over or shipping available. Tell me the style and size you want and I'll pick for you.` : `${name}${city ? `, based in ${city}` : ''}. My closet is being restocked — stockings and lingerie will be added soon. Everything is personally worn, sanitised and sealed, photographed as-is. Tell me what you are looking for and I'll let you know once it is live.`;
        const ar = n ? `${name}${city ? `، مقرها ${city}` : ''}. لدي ${n} قطعة خاصة، معظمها ${enCats}${priceEn}. جميعها مستعملة شخصياً ومغسولة ومعقمة ومغلقة بشكل فردي، والصور حقيقية بدون تعديل. التسليم المحلي أو الشحن متاح. أخبريني بالمقاس والموديل وسأختار لك.` : `${name}${city ? `، مقرها ${city}` : ''}. الخزانة قيد التحديث، وستضاف قطع جديدة قريباً. كل القطع مستعملة شخصياً ومعقمة، والصور حقيقية. أخبريني بما تبحثين عنه.`;
        return {
            zh,
            en,
            ar
        };
    }
    // ── 单品 ────────────────────────────────────────────────
    /**
   * 单品自动描述：只使用后台已填的真实字段（分类/价格/库存/规格/编号/图片数量），
   * 不推测颜色、材质、品牌、成色、真假，避免把东西描述错。
   */ async generateItemDesc(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT i.id, i.category, i.price, i.currency, i.stock, i.code, i.code_to, i.images,
             i.title_zh, i.title_en, i.title_ar, i.specs,
             s.name AS seller_name, s.city AS seller_city
      FROM preloved_items i
      LEFT JOIN preloved_sellers s ON s.id = i.seller_id
      WHERE i.id = ${id} LIMIT 1
    `);
        if (!rows.length) throw new _common.NotFoundException('单品不存在');
        return this.buildItemDesc(rows[0]);
    }
    /** 未保存的草稿也能生成：只用当前表单里已填的真实字段 */ async generateItemDescDraft(dto) {
        return this.buildItemDesc({
            category: dto?.category,
            price: dto?.price,
            currency: dto?.currency || 'AED',
            stock: dto?.stock,
            code: dto?.code,
            code_to: dto?.codeTo,
            images: Array.isArray(dto?.images) ? dto.images : [],
            title_zh: dto?.title?.zh,
            title_en: dto?.title?.en,
            title_ar: dto?.title?.ar,
            specs: dto?.specs || {},
            seller_name: dto?.sellerName,
            seller_city: dto?.sellerCity
        });
    }
    buildItemDesc(it) {
        const CAT = {
            stockings: {
                zh: '丝袜',
                en: 'stockings',
                ar: 'جوارب نسائية'
            },
            panties: {
                zh: '内裤',
                en: 'panties',
                ar: 'ملابس داخلية سفلية'
            },
            bra: {
                zh: '内衣胸罩',
                en: 'bra',
                ar: 'حمالة صدر'
            },
            lingerie: {
                zh: '内衣套装',
                en: 'lingerie set',
                ar: 'طقم لانجيري'
            }
        };
        const cat = CAT[String(it.category || 'stockings')] || CAT.stockings;
        const price = Number(it.price) || 0;
        const stock = Number(it.stock) || 0;
        const currency = it.currency || 'AED';
        const images = Array.isArray(it.images) ? it.images.filter(Boolean) : [];
        const seller = String(it.seller_name || '').trim() || '她';
        const city = String(it.seller_city || '').trim();
        let specs = {};
        if (it.specs && typeof it.specs === 'object') specs = it.specs;
        else if (typeof it.specs === 'string') {
            try {
                specs = JSON.parse(it.specs);
            } catch  {
                specs = {};
            }
        }
        const specParts = Object.entries(specs).map(([k, v])=>{
            const vals = Array.isArray(v) ? v.filter(Boolean).join(' / ') : String(v || '');
            return vals ? `${k} ${vals}` : '';
        }).filter(Boolean);
        const titleZh = String(it.title_zh || '').trim() || `${cat.zh}一件`;
        const titleEn = String(it.title_en || '').trim() || `Pre-loved ${cat.en}`;
        const titleAr = String(it.title_ar || '').trim() || `${cat.ar} مستعملة`;
        const stockZh = stock > 0 ? `现货 ${stock} 件` : '暂时缺货，可先预定';
        const stockEn = stock > 0 ? `${stock} in stock` : 'currently out of stock, pre-order available';
        const stockAr = stock > 0 ? `متوفر ${stock} قطعة` : 'غير متوفر حالياً، يمكن الحجز';
        const codeZh = it.code ? `，带原编号 ${it.code}` : '';
        const codeEn = it.code ? `, original code ${it.code}` : '';
        const codeAr = it.code ? `، بالرمز الأصلي ${it.code}` : '';
        const specZh = specParts.length ? `规格：${specParts.join('；')}。` : '';
        const specEn = specParts.length ? `Specs: ${specParts.join('; ')}. ` : '';
        const specAr = specParts.length ? `المواصفات: ${specParts.join('؛ ')}. ` : '';
        const imgZh = images.length ? `实拍图 ${images.length} 张，所见即所得。` : '图片稍后补充。';
        const imgEn = images.length ? `${images.length} real photos, what you see is what you get. ` : 'Photos coming soon. ';
        const imgAr = images.length ? `${images.length} صور حقيقية لما ستحصل عليه. ` : 'الصور ستضاف قريباً. ';
        const cityZh = city ? `${seller}（常驻${city}）` : seller;
        const cityEn = city ? `${seller} (based in ${city})` : seller;
        const cityAr = city ? `${seller} (مقرها ${city})` : seller;
        const zh = `${titleZh}。分类：${cat.zh}；价格 ${currency} ${price}；${stockZh}${codeZh}。${specZh}${imgZh}来自${cityZh}的衣橱，逐件清洗消毒后独立密封，同城可当面交接、外地可寄。尺码或细节想确认，直接聊。`;
        const en = `${titleEn}. Category: ${cat.en}; ${currency} ${price}; ${stockEn}${codeEn}. ${specEn}${imgEn}From ${cityEn}'s closet, cleaned, sanitised and sealed individually. Local hand-over or shipping. Message me for sizing or details.`;
        const ar = `${titleAr}. ${cat.ar}؛ السعر ${currency} ${price}؛ ${stockAr}${codeAr}. ${specAr}${imgAr}من خزانة ${cityAr}، مغسولة ومعقمة ومغلقة بشكل فردي. التسليم المحلي أو الشحن متاح. تواصلي معي للمقاس أو التفاصيل.`;
        return {
            zh,
            en,
            ar
        };
    }
    async createItem(dto) {
        const sellerId = String(dto.sellerId || dto.seller_id || '').trim();
        if (!sellerId) throw new _common.BadRequestException('请选择卖家');
        const images = Array.isArray(dto.images) ? dto.images.map((x)=>String(x).trim()).filter(Boolean) : [];
        const title = dto.title || {};
        // 不再强制：名字和图片都可以后补，先让她保存草稿
        if (!String(title.zh || title.en || '').trim() && !images.length) {
            title.zh = '未命名单品';
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO preloved_items (
        seller_id, category, price, currency, stock, code, code_to, images,
        title_zh, title_en, title_ar, desc_zh, desc_en, desc_ar, specs, sort_order, is_active
      ) VALUES (
        ${sellerId},
        ${String(dto.category || 'stockings')},
        ${Number(dto.price) || 0},
        ${String(dto.currency || 'AED')},
        ${Number(dto.stock) || 0},
        ${dto.code ? String(dto.code).trim() : null},
        ${dto.codeTo ? String(dto.codeTo).trim() : null},
        ${pgTextArray(images)},
        ${String(title.zh || '')},
        ${String(title.en || '')},
        ${String(title.ar || '')},
        ${String(dto.desc?.zh || '')},
        ${String(dto.desc?.en || '')},
        ${String(dto.desc?.ar || '')},
        ${(0, _drizzleorm.sql)`${JSON.stringify(specsInput(dto.specs))}::jsonb`},
        ${Number(dto.sortOrder ?? 0)},
        ${dto.isActive !== false}
      )
      RETURNING ${ITEM_FIELDS_RETURNING}
    `);
        return mapItem(rows[0]);
    }
    async updateItem(id, dto) {
        const sets = [];
        if (dto.sellerId !== undefined || dto.seller_id !== undefined) sets.push((0, _drizzleorm.sql)`seller_id = ${String(dto.sellerId ?? dto.seller_id)}`);
        if (dto.category !== undefined) sets.push((0, _drizzleorm.sql)`category = ${String(dto.category)}`);
        if (dto.price !== undefined) sets.push((0, _drizzleorm.sql)`price = ${Number(dto.price) || 0}`);
        if (dto.currency !== undefined) sets.push((0, _drizzleorm.sql)`currency = ${String(dto.currency || 'AED')}`);
        if (dto.stock !== undefined) sets.push((0, _drizzleorm.sql)`stock = ${Number(dto.stock) || 0}`);
        if (dto.code !== undefined) sets.push((0, _drizzleorm.sql)`code = ${dto.code ? String(dto.code).trim() : null}`);
        if (dto.codeTo !== undefined) sets.push((0, _drizzleorm.sql)`code_to = ${dto.codeTo ? String(dto.codeTo).trim() : null}`);
        if (dto.images !== undefined) {
            const images = Array.isArray(dto.images) ? dto.images.map((x)=>String(x).trim()).filter(Boolean) : [];
            sets.push((0, _drizzleorm.sql)`images = ${pgTextArray(images)}`);
        }
        if (dto.title !== undefined) {
            sets.push((0, _drizzleorm.sql)`title_zh = ${String(dto.title?.zh || '')}`);
            sets.push((0, _drizzleorm.sql)`title_en = ${String(dto.title?.en || '')}`);
            sets.push((0, _drizzleorm.sql)`title_ar = ${String(dto.title?.ar || '')}`);
        }
        if (dto.desc !== undefined) {
            sets.push((0, _drizzleorm.sql)`desc_zh = ${String(dto.desc?.zh || '')}`);
            sets.push((0, _drizzleorm.sql)`desc_en = ${String(dto.desc?.en || '')}`);
            sets.push((0, _drizzleorm.sql)`desc_ar = ${String(dto.desc?.ar || '')}`);
        }
        if (dto.specs !== undefined) sets.push((0, _drizzleorm.sql)`specs = ${(0, _drizzleorm.sql)`${JSON.stringify(specsInput(dto.specs))}::jsonb`}`);
        if (dto.sortOrder !== undefined || dto.sort_order !== undefined) sets.push((0, _drizzleorm.sql)`sort_order = ${Number(dto.sortOrder ?? dto.sort_order)}`);
        if (dto.isActive !== undefined) sets.push((0, _drizzleorm.sql)`is_active = ${!!dto.isActive}`);
        if (!sets.length) throw new _common.BadRequestException('没有需要更新的字段');
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      UPDATE preloved_items AS i SET ${_drizzleorm.sql.join(sets, (0, _drizzleorm.sql)`, `)} WHERE i.id = ${id}
      RETURNING ${ITEM_FIELDS}
    `);
        if (!rows.length) throw new _common.NotFoundException('单品不存在');
        return mapItem(rows[0]);
    }
    async deleteItem(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`DELETE FROM preloved_items WHERE id = ${id} RETURNING id`);
        if (!rows.length) throw new _common.NotFoundException('单品不存在');
    }
    constructor(db){
        this.db = db;
    }
};
PrelovedService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], PrelovedService);

//# sourceMappingURL=preloved.service.js.map