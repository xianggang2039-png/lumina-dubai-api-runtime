"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ServiceCenterService", {
    enumerable: true,
    get: function() {
        return ServiceCenterService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _bcryptjs = /*#__PURE__*/ _interop_require_wildcard(require("bcryptjs"));
const _webpush = /*#__PURE__*/ _interop_require_wildcard(require("web-push"));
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
const VAPID_SUBJECT = process.env.VAPID_SUBJECT || 'mailto:xianggang2036@gmail.com';
const VAPID_PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY || '';
const VAPID_PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY || '';
if (VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY) {
    _webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
}
/** 迪拜上门按摩常规菜单：技师没填服务时，审批通过自动铺一套，避免「没有价格无法上线」 */ const DEFAULT_MASSAGE_SERVICES = [
    {
        nameEn: 'Swedish Massage',
        nameZh: '瑞典式按摩',
        nameAr: 'مساج سويدي',
        priceAed: 380,
        durationMinutes: 60
    },
    {
        nameEn: 'Deep Tissue Massage',
        nameZh: '深层组织按摩',
        nameAr: 'مساج الأنسجة العميقة',
        priceAed: 399,
        durationMinutes: 60
    },
    {
        nameEn: 'Thai Massage',
        nameZh: '泰式按摩',
        nameAr: 'مساج تايلندي',
        priceAed: 399,
        durationMinutes: 60
    },
    {
        nameEn: 'Aromatherapy Massage',
        nameZh: '芳香精油按摩',
        nameAr: 'مساج عطري',
        priceAed: 420,
        durationMinutes: 60
    },
    {
        nameEn: 'Hot Stone & Aroma',
        nameZh: '热石精油',
        nameAr: 'أحجار ساخنة',
        priceAed: 469,
        durationMinutes: 90
    },
    {
        nameEn: 'Sports Massage',
        nameZh: '运动按摩',
        nameAr: 'مساج رياضي',
        priceAed: 449,
        durationMinutes: 60
    },
    {
        nameEn: 'Head Neck & Shoulder',
        nameZh: '头颈肩按摩',
        nameAr: 'الرأس والرقبة',
        priceAed: 250,
        durationMinutes: 30
    },
    {
        nameEn: 'Back & Shoulder',
        nameZh: '背部肩颈',
        nameAr: 'الظهر والكتف',
        priceAed: 300,
        durationMinutes: 45
    },
    {
        nameEn: 'Foot Reflexology',
        nameZh: '足部反射',
        nameAr: 'مساج القدمين',
        priceAed: 300,
        durationMinutes: 45
    },
    {
        nameEn: 'Lymphatic Drainage',
        nameZh: '淋巴引流',
        nameAr: 'تصريف اللمف',
        priceAed: 479,
        durationMinutes: 60
    },
    {
        nameEn: 'Pre-Natal Massage',
        nameZh: '孕期按摩',
        nameAr: 'مساج الحمل',
        priceAed: 420,
        durationMinutes: 60
    },
    {
        nameEn: 'Balinese Massage',
        nameZh: '巴厘岛按摩',
        nameAr: 'مساج بالي',
        priceAed: 420,
        durationMinutes: 60
    },
    {
        nameEn: 'Moroccan Bath Ritual',
        nameZh: '摩洛哥浴',
        nameAr: 'الحمام المغربي',
        priceAed: 450,
        durationMinutes: 60
    },
    {
        nameEn: 'Cupping Therapy',
        nameZh: '拔罐',
        nameAr: 'الحجامة',
        priceAed: 350,
        durationMinutes: 45
    },
    {
        nameEn: 'Four Hands Massage',
        nameZh: '四手按摩',
        nameAr: 'مساج أربع أيدي',
        priceAed: 599,
        durationMinutes: 60
    },
    {
        nameEn: 'Couples Massage',
        nameZh: '双人按摩',
        nameAr: 'مساج للأزواج',
        priceAed: 750,
        durationMinutes: 60
    },
    {
        nameEn: 'Full Body 90 min',
        nameZh: '全身 90 分钟',
        nameAr: 'جسم كامل ٩٠ دقيقة',
        priceAed: 530,
        durationMinutes: 90
    },
    {
        nameEn: 'Extension +30 min',
        nameZh: '加钟 30 分钟',
        nameAr: 'تمديد ٣٠ دقيقة',
        priceAed: 100,
        durationMinutes: 30
    }
];
let ServiceCenterService = class ServiceCenterService {
    // ── banners ────────────────────────────────────────────────
    async listBanners() {
        return this.db.execute((0, _drizzleorm.sql)`SELECT id, image_url, link, title, sort_order FROM banners WHERE is_active = true ORDER BY sort_order ASC, _created_at ASC`);
    }
    // ── technicians: public ────────────────────────────────────
    async listTechnicians(serviceType) {
        const base = (0, _drizzleorm.sql)`
      SELECT t.id, t.customer_id, t.display_name, t.avatar_url, t.bio, t.service_type, t.whatsapp,
             CASE WHEN t.photo_access = 'all' THEN t.photos ELSE t.photos[1:1] END AS photos,
             t.photo_access, COALESCE(cardinality(t.photos), 0) AS total_photo_count,
             t.rating, t.review_count,
             (SELECT min(ts.price_aed) FROM technician_services ts WHERE ts.technician_id = t.id AND ts.is_active = true) AS min_price
      FROM technicians t
      WHERE t.status = 'approved' AND t.is_active = true AND t.is_online IS NOT FALSE`;
        if (serviceType) {
            return this.db.execute((0, _drizzleorm.sql)`${base} AND t.service_type = ${serviceType} ORDER BY t.sort_order ASC, t.rating DESC, t._created_at ASC`);
        }
        return this.db.execute((0, _drizzleorm.sql)`${base} ORDER BY t.sort_order ASC, t.rating DESC, t._created_at ASC`);
    }
    async getTechnician(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT t.id, t.customer_id, t.display_name, t.avatar_url, t.bio, t.service_type, t.whatsapp,
                 CASE WHEN t.photo_access = 'all' THEN t.photos ELSE t.photos[1:1] END AS photos,
                 t.photo_access, COALESCE(cardinality(t.photos), 0) AS total_photo_count,
                 t.rating, t.review_count, t.status, t.is_active, t.sort_order
          FROM technicians t WHERE t.id = ${id}`);
        if (rows.length === 0) throw new _common.NotFoundException('技师不存在');
        // 未审核 / 被暂停 / 未启用：对客户给出明确原因，前端展示“审核中，暂未上线”
        const t = rows[0];
        if (t.status !== 'approved' || t.is_active === false) {
            throw new _common.NotFoundException('该技师正在审核中，暂未上线');
        }
        const services = await this.db.execute((0, _drizzleorm.sql)`SELECT id, name_en, name_zh, name_ar, price_aed, duration_minutes
          FROM technician_services
          WHERE technician_id = ${id} AND is_active = true
          ORDER BY _created_at ASC`);
        return {
            ...rows[0],
            services
        };
    }
    // ── technician reviews ─────────────────────────────────────
    async listReviews(technicianId) {
        const res = await this.db.execute((0, _drizzleorm.sql)`SELECT id, technician_id, customer_name, rating, comment, status, _created_at
          FROM technician_reviews
          WHERE technician_id = ${technicianId} AND status = 'approved'
          ORDER BY _created_at DESC`);
        return res;
    }
    async addReview(technicianId, dto, customerId) {
        const rating = Math.min(5, Math.max(1, Math.round(Number(dto.rating) || 5)));
        const comment = (dto.comment || '').toString().slice(0, 500);
        const name = (dto.customerName || 'Guest').toString().slice(0, 100);
        const inserted = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_reviews (technician_id, customer_id, customer_name, rating, comment, status)
          VALUES (${technicianId}, ${customerId}, ${name}, ${rating}, ${comment}, 'approved')
          RETURNING id, technician_id, customer_name, rating, comment, status, _created_at`);
        const row = inserted[0];
        // 实时更新技师平均分与评价数
        await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET
            rating = (SELECT COALESCE(round(avg(rating)::numeric, 2), 0) FROM technician_reviews WHERE technician_id = ${technicianId} AND status = 'approved'),
            review_count = (SELECT count(*)::int FROM technician_reviews WHERE technician_id = ${technicianId} AND status = 'approved')
          WHERE id = ${technicianId}`);
        return row;
    }
    // ── technician: own profile (customer token) ───────────────
    async getMyTechnician(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT t.id, t.customer_id, t.display_name, t.avatar_url, t.bio, t.service_type, t.whatsapp, t.photos, t.photo_access, t.rating, t.review_count, t.status, t.approved_at, t.verification_video, t.service_areas
          FROM technicians t WHERE t.customer_id = ${customerId}`);
        if (rows.length === 0) {
            return null;
        }
        const services = await this.db.execute((0, _drizzleorm.sql)`SELECT id, name_en, name_zh, name_ar, price_aed, duration_minutes, is_active
          FROM technician_services WHERE technician_id = ${rows[0].id}
          ORDER BY _created_at ASC`);
        return {
            ...rows[0],
            services
        };
    }
    // 前端同时存在驼峰(nameEn)与蛇形(name_en)两种提交格式，统一归一化，
    // 避免 name_en 为空触发 NOT NULL 约束导致「申请提交失败」。
    normalizeServices(list) {
        return (Array.isArray(list) ? list : []).map((s)=>({
                nameEn: String(s?.nameEn ?? s?.name_en ?? s?.nameZh ?? s?.name_zh ?? '').trim(),
                nameZh: String(s?.nameZh ?? s?.name_zh ?? '').trim(),
                nameAr: String(s?.nameAr ?? s?.name_ar ?? '').trim(),
                priceAed: Number(s?.priceAed ?? s?.price_aed ?? 0) || 0,
                durationMinutes: Number(s?.durationMinutes ?? s?.duration_minutes ?? 60) || 60
            })).filter((s)=>s.nameEn.length > 0);
    }
    /**
   * photos 列是 PostgreSQL text[]。在原始 sql 模板里直接插入 JS 数组，
   * Drizzle 会把它展开成 ($1, $2) 行构造器，Postgres 报 42804
   * （cannot cast record to text[]），导致录入/申请 500。
   * 这里显式构造 ARRAY[...]::text[] 字面量。
   */ pgTextArray(values) {
        const safe = (Array.isArray(values) ? values : []).map((v)=>String(v ?? '').trim()).filter((v)=>v.length > 0);
        if (safe.length === 0) return (0, _drizzleorm.sql)`'{}'::text[]`;
        return (0, _drizzleorm.sql)`ARRAY[${_drizzleorm.sql.join(safe.map((v)=>(0, _drizzleorm.sql)`${v}`), (0, _drizzleorm.sql)`, `)}]::text[]`;
    }
    async applyTechnician(customerId, dto) {
        if (!dto.displayName || dto.displayName.trim().length === 0) {
            throw new _common.BadRequestException('请填写技师姓名/艺名');
        }
        const existing = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM technicians WHERE customer_id = ${customerId}`);
        if (existing.length > 0) {
            throw new _common.BadRequestException('您已提交过技师申请，请勿重复提交');
        }
        const photos = dto.photos && dto.photos.length > 0 ? dto.photos : [];
        const avatarUrl = dto.avatarUrl || (photos.length > 0 ? photos[0] : null);
        if (!avatarUrl) {
            throw new _common.BadRequestException('请上传一张本人照片（用于顾客识别技师）');
        }
        const gallery = photos.includes(avatarUrl) ? photos : [
            avatarUrl,
            ...photos
        ];
        const photoAccess = dto.photoAccess === 'partial' ? 'partial' : 'all';
        const verificationVideo = String(dto.verificationVideo || '').trim() || null;
        const inserted = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technicians (customer_id, display_name, avatar_url, bio, service_type, whatsapp, photos, photo_access, status, verification_video)
          VALUES (${customerId}, ${dto.displayName}, ${avatarUrl}, ${dto.bio || null}, ${dto.serviceType || 'massage'}, ${dto.whatsapp || null}, ${this.pgTextArray(gallery)}, ${photoAccess}, 'pending', ${verificationVideo})
          RETURNING id, display_name, status`);
        const technicianId = inserted[0].id;
        if (dto.services && dto.services.length > 0) {
            for (const s of this.normalizeServices(dto.services)){
                await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_services (technician_id, name_en, name_zh, name_ar, price_aed, duration_minutes)
              VALUES (${technicianId}, ${s.nameEn}, ${s.nameZh}, ${s.nameAr}, ${s.priceAed}, ${s.durationMinutes})`);
            }
        }
        // notify admins
        await this.notifyAdmins('新技师申请', `技师「${dto.displayName}」提交了入驻申请，请到后台审核。`, 'technician', '/admin/technician-approvals');
        return inserted[0];
    }
    /**
   * 走技师入口注册/登录时先落一条技师档案（无照片、待补充），
   * 这样后台「技师申请审批」立刻能识别出这是技师，而不是混在会员里。
   */ async registerTechnicianIntent(customerId, displayName) {
        const existing = await this.db.execute((0, _drizzleorm.sql)`SELECT id, display_name, status, coalesce(array_length(photos, 1), 0) AS photo_count
          FROM technicians WHERE customer_id = ${customerId} LIMIT 1`);
        if (existing.length > 0) {
            return {
                ...existing[0],
                created: false
            };
        }
        const name = String(displayName || '').trim() || String((await this.db.execute((0, _drizzleorm.sql)`SELECT full_name FROM customers WHERE id = ${customerId} LIMIT 1`))[0]?.full_name || '').trim() || '技师（待填资料）';
        const rows = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technicians (customer_id, display_name, service_type, photos, photo_access, status)
          VALUES (${customerId}, ${name}, 'massage', ARRAY[]::text[], 'all', 'pending')
          RETURNING id, display_name, status, coalesce(array_length(photos, 1), 0) AS photo_count`);
        await this.notifyAdmins('新技师注册', `技师「${name}」从技师入口注册，资料待提交，请留意其申请进度。`, 'technician', '/admin/technician-approvals');
        return {
            ...rows[0],
            created: true
        };
    }
    async updateMyTechnician(customerId, dto) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM technicians WHERE customer_id = ${customerId}`);
        if (rows.length === 0) throw new _common.NotFoundException('技师资料不存在');
        const technicianId = rows[0].id;
        const photos = dto.photos && dto.photos.length > 0 ? dto.photos : [];
        const avatarUrl = dto.avatarUrl || (photos.length > 0 ? photos[0] : null);
        const gallery = avatarUrl ? photos.includes(avatarUrl) ? photos : [
            avatarUrl,
            ...photos
        ] : photos;
        const photoAccess = dto.photoAccess === 'partial' ? 'partial' : 'all';
        const verificationVideoRaw = dto.verificationVideo;
        const hasVideoUpdate = verificationVideoRaw !== undefined;
        await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians
          SET display_name = ${dto.displayName}, avatar_url = ${avatarUrl},
              bio = ${dto.bio || null}, service_type = ${dto.serviceType || 'massage'},
              whatsapp = ${dto.whatsapp || null}, photos = ${this.pgTextArray(gallery)}, photo_access = ${photoAccess},
              verification_video = ${hasVideoUpdate ? String(verificationVideoRaw || '').trim() || null : (0, _drizzleorm.sql)`verification_video`},
              _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${technicianId}`);
        if (dto.services) {
            await this.db.execute((0, _drizzleorm.sql)`DELETE FROM technician_services WHERE technician_id = ${technicianId}`);
            for (const s of this.normalizeServices(dto.services)){
                await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_services (technician_id, name_en, name_zh, name_ar, price_aed, duration_minutes)
              VALUES (${technicianId}, ${s.nameEn}, ${s.nameZh}, ${s.nameAr}, ${s.priceAed}, ${s.durationMinutes})`);
            }
        }
        return this.getMyTechnician(customerId);
    }
    /** 技师自助改资料：只改本次传了的字段，不动价格表、不改审核状态 */ async techUpdateProfile(customerId, dto) {
        const tech = await this.requireTechByCustomer(customerId);
        const sets = [];
        if (dto.displayName !== undefined || dto.display_name !== undefined) {
            const name = String(dto.displayName ?? dto.display_name ?? '').trim();
            if (!name) throw new _common.BadRequestException('名字不能为空');
            sets.push((0, _drizzleorm.sql)`display_name = ${name}`);
        }
        if (dto.bio !== undefined) sets.push((0, _drizzleorm.sql)`bio = ${String(dto.bio || '').trim() || null}`);
        if (dto.whatsapp !== undefined) sets.push((0, _drizzleorm.sql)`whatsapp = ${String(dto.whatsapp || '').trim() || null}`);
        if (dto.photos !== undefined) {
            const photos = Array.isArray(dto.photos) ? dto.photos.map((x)=>String(x).trim()).filter(Boolean) : [];
            if (photos.length) {
                sets.push((0, _drizzleorm.sql)`photos = ${this.pgTextArray(photos)}`);
                sets.push((0, _drizzleorm.sql)`avatar_url = ${photos[0]}`);
            }
        }
        if (dto.serviceAreas !== undefined || dto.service_areas !== undefined) {
            const raw = Array.isArray(dto.serviceAreas ?? dto.service_areas) ? dto.serviceAreas ?? dto.service_areas : String(dto.serviceAreas ?? dto.service_areas ?? '').split(/[,，、\n]/);
            const areas = raw.map((x)=>String(x).trim()).filter(Boolean).slice(0, 20);
            sets.push((0, _drizzleorm.sql)`service_areas = ${this.pgTextArray(areas)}`);
        }
        if (!sets.length) throw new _common.BadRequestException('没有需要保存的修改');
        sets.push((0, _drizzleorm.sql)`_updated_at = CURRENT_TIMESTAMP`);
        await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET ${_drizzleorm.sql.join(sets, (0, _drizzleorm.sql)`, `)} WHERE id = ${tech.id}`);
        return this.getMyTechnician(customerId);
    }
    // ── bookings ───────────────────────────────────────────────
    async createBooking(dto) {
        if (!dto.technicianId || !dto.customerName || !dto.customerPhone || !dto.serviceName || !dto.scheduledAt) {
            throw new _common.BadRequestException('请填写完整的预约信息（技师、姓名、电话、服务、时间）');
        }
        const tech = await this.db.execute((0, _drizzleorm.sql)`SELECT id, customer_id, display_name FROM technicians WHERE id = ${dto.technicianId} AND status = 'approved'`);
        if (tech.length === 0) throw new _common.NotFoundException('技师不存在或未开通');
        const bookingNo = 'BK' + Date.now().toString().slice(-10) + Math.floor(Math.random() * 900 + 100);
        const scheduled = new Date(dto.scheduledAt).toISOString();
        const inserted = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO bookings (booking_no, technician_id, customer_id, customer_name, customer_phone, service_name, service_price_aed, duration_minutes, scheduled_at, notes, status)
          VALUES (${bookingNo}, ${dto.technicianId}, ${dto.customerId || null}, ${dto.customerName}, ${dto.customerPhone}, ${dto.serviceName}, ${Number(dto.servicePriceAed) || 0}, ${Number(dto.durationMinutes) || 60}, ${scheduled}, ${dto.notes || null}, 'pending')
          RETURNING id, booking_no, technician_id, service_name, service_price_aed, scheduled_at, status`);
        // notify technician
        if (tech[0].customer_id) {
            await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
            VALUES ('customer', ${tech[0].customer_id}, '新预约提醒', ${`您有一条来自 ${dto.customerName} 的新预约（${dto.serviceName}，${dto.scheduledAt}），请及时确认。`}, 'booking', '/technician/bookings')`);
            await this.pushToUser(tech[0].customer_id, '新预约提醒', `${dto.customerName} 预约了「${dto.serviceName}」`);
        }
        await this.notifyAdmins('新预约通知', `${dto.customerName} 预约了技师「${tech[0].display_name}」的「${dto.serviceName}」，时间 ${dto.scheduledAt}。`, 'booking', '/admin/bookings');
        return inserted[0];
    }
    async listMyBookingsAsTechnician(customerId) {
        const tech = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM technicians WHERE customer_id = ${customerId}`);
        if (tech.length === 0) return [];
        return this.db.execute((0, _drizzleorm.sql)`SELECT b.id, b.booking_no, b.customer_name, b.customer_phone, b.service_name, b.service_price_aed, b.duration_minutes, b.scheduled_at, b.notes, b.status, b._created_at
          FROM bookings b WHERE b.technician_id = ${tech[0].id}
          ORDER BY b.scheduled_at DESC`);
    }
    async listMyBookingsAsCustomer(customerId) {
        return this.db.execute((0, _drizzleorm.sql)`SELECT b.id, b.booking_no, b.service_name, b.service_price_aed, b.duration_minutes, b.scheduled_at, b.notes, b.status, b._created_at, t.display_name AS technician_name
          FROM bookings b LEFT JOIN technicians t ON b.technician_id = t.id
          WHERE b.customer_id = ${customerId}
          ORDER BY b.scheduled_at DESC`);
    }
    async updateMyBookingStatus(customerId, bookingId, status) {
        if (![
            'confirmed',
            'cancelled'
        ].includes(status)) {
            throw new _common.BadRequestException('状态仅支持 confirmed / cancelled');
        }
        const tech = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM technicians WHERE customer_id = ${customerId}`);
        if (tech.length === 0) throw new _common.BadRequestException('仅技师本人可操作');
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET status = ${status}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${bookingId} AND technician_id = ${tech[0].id}
          RETURNING id, booking_no, status, customer_id, customer_name, service_name`);
        if (rows.length === 0) throw new _common.NotFoundException('预约不存在');
        if (rows[0].customer_id) {
            await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
            VALUES ('customer', ${rows[0].customer_id}, '预约状态更新', ${`您的预约（${rows[0].service_name}）已被技师${status === 'confirmed' ? '确认' : '取消'}。`}, 'booking', '/bookings')`);
            await this.pushToUser(rows[0].customer_id, '预约状态更新', `您的预约「${rows[0].service_name}」已${status === 'confirmed' ? '确认' : '取消'}`);
        }
        return rows[0];
    }
    // ── 客户修改自己的预约时间 ──
    async rescheduleMyBooking(customerId, bookingId, scheduledAt) {
        const when = new Date(scheduledAt);
        if (isNaN(when.getTime())) {
            throw new _common.BadRequestException('预约时间格式不正确');
        }
        if (when.getTime() < Date.now() - 5 * 60 * 1000) {
            throw new _common.BadRequestException('预约时间必须晚于当前时间');
        }
        const scheduled = when.toISOString();
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET scheduled_at = ${scheduled}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${bookingId} AND customer_id = ${customerId}
          RETURNING id, booking_no, technician_id, customer_id, customer_name, service_name, scheduled_at, status`);
        if (rows.length === 0) throw new _common.NotFoundException('预约不存在或无权操作');
        const row = rows[0];
        if (row.technician_id) {
            const tech = await this.db.execute((0, _drizzleorm.sql)`SELECT customer_id FROM technicians WHERE id = ${row.technician_id}`);
            if (tech.length > 0 && tech[0].customer_id) {
                await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
              VALUES ('customer', ${tech[0].customer_id}, '预约时间已修改', ${`客户 ${row.customer_name} 将「${row.service_name}」改期至 ${scheduledAt}。`}, 'booking', '/technician/bookings')`);
                await this.pushToUser(tech[0].customer_id, '预约时间已修改', `${row.customer_name} 将「${row.service_name}」改期至 ${scheduledAt}`);
            }
        }
        return row;
    }
    // ── notifications ──────────────────────────────────────────
    async listNotifications(userId) {
        return this.db.execute((0, _drizzleorm.sql)`SELECT id, user_type, title, body, category, link, is_read, _created_at
          FROM notifications WHERE user_id = ${userId}
          ORDER BY _created_at DESC LIMIT 100`);
    }
    async markAllRead(userId) {
        await this.db.execute((0, _drizzleorm.sql)`UPDATE notifications SET is_read = true WHERE user_id = ${userId} AND is_read = false`);
    }
    // ── push subscriptions ─────────────────────────────────────
    async subscribePush(userId, dto) {
        if (!dto.endpoint) throw new _common.BadRequestException('缺少推送 endpoint');
        const keysJson = JSON.stringify(dto.keys || {});
        await this.db.execute((0, _drizzleorm.sql)`INSERT INTO push_subscriptions (user_id, endpoint, keys_json)
          VALUES (${userId}, ${dto.endpoint}, ${keysJson})
          ON CONFLICT (endpoint) DO UPDATE SET user_id = EXCLUDED.user_id, keys_json = EXCLUDED.keys_json, _created_at = CURRENT_TIMESTAMP
          RETURNING id`);
        return {
            ok: true
        };
    }
    async unsubscribePush(userId, endpoint) {
        if (!endpoint) return;
        await this.db.execute((0, _drizzleorm.sql)`DELETE FROM push_subscriptions WHERE user_id = ${userId} AND endpoint = ${endpoint}`);
    }
    async pushToUser(userId, title, body, link = '/') {
        if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) return;
        try {
            const subs = await this.db.execute((0, _drizzleorm.sql)`SELECT endpoint, keys_json FROM push_subscriptions WHERE user_id = ${userId}`);
            const payload = JSON.stringify({
                title,
                body,
                link
            });
            for (const s of subs){
                let keys = {};
                try {
                    keys = JSON.parse(String(s.keys_json || '{}'));
                } catch  {}
                const sub = {
                    endpoint: s.endpoint,
                    keys: {
                        p256dh: keys.p256dh || '',
                        auth: keys.auth || ''
                    }
                };
                try {
                    await _webpush.sendNotification(sub, payload);
                } catch (e) {
                    // 410/404 = subscription gone
                    if (e && (e.statusCode === 410 || e.statusCode === 404)) {
                        await this.db.execute((0, _drizzleorm.sql)`DELETE FROM push_subscriptions WHERE endpoint = ${s.endpoint}`);
                    }
                }
            }
        } catch (e) {
        // never break business flow
        }
    }
    // ── admin ──────────────────────────────────────────────────
    async adminListTechnicians(status) {
        if (status) {
            return this.db.execute((0, _drizzleorm.sql)`SELECT t.id, t.customer_id, t.display_name, t.avatar_url, t.bio, t.service_type, t.whatsapp, t.photos, t.photo_access, t.rating, t.review_count, t.status, t.is_active, t.sort_order, t.verification_video, t._created_at,
                c.full_name AS customer_name, c.phone AS customer_phone, c.email AS customer_email
            FROM technicians t LEFT JOIN customers c ON t.customer_id = c.id
            WHERE t.status = ${status}
            ORDER BY t.sort_order ASC, t._created_at DESC`);
        }
        return this.db.execute((0, _drizzleorm.sql)`SELECT t.id, t.customer_id, t.display_name, t.avatar_url, t.bio, t.service_type, t.whatsapp, t.photos, t.photo_access, t.rating, t.review_count, t.status, t.is_active, t.sort_order, t.verification_video, t._created_at,
              c.full_name AS customer_name, c.phone AS customer_phone, c.email AS customer_email
          FROM technicians t LEFT JOIN customers c ON t.customer_id = c.id
          ORDER BY t.sort_order ASC, t._created_at DESC`);
    }
    async adminCreateTechnician(dto) {
        const displayName = String(dto.displayName || dto.display_name || '').trim();
        if (!displayName) throw new _common.BadRequestException('技师姓名不能为空');
        const photosRaw = Array.isArray(dto.photos) ? dto.photos : String(dto.photos || '');
        const photos = Array.isArray(dto.photos) ? dto.photos : photosRaw.split(/[,，\n]/).map((p)=>p.trim()).filter(Boolean);
        const avatarUrl = photos[0] || dto.avatarUrl || dto.avatar_url || null;
        if (!avatarUrl) {
            throw new _common.BadRequestException('请上传技师的本人照片（必传，顾客要能认出技师本人）');
        }
        const galleryPhotos = photos.some((p)=>String(p || '').trim() === avatarUrl) ? photos : [
            avatarUrl,
            ...photos
        ];
        let customerId = dto.customerId || null;
        let phoneNormalized = null;
        if (dto.phone) {
            const phone = String(dto.phone).replace(/[^0-9+]/g, '');
            phoneNormalized = phone;
            const match = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM customers WHERE phone = ${phone} OR phone = ${phone.replace(/^\+/, '')} LIMIT 1`);
            if (match.length > 0) customerId = match[0].id;
        }
        // 手动录入时允许直接开登录账号：手机号 + 密码。
        // 已有同号会员则挂到他身上（并可顺手改密码），没有则现建一个 customer。
        const rawPassword = dto.password !== undefined ? String(dto.password) : '';
        if (rawPassword) {
            if (!phoneNormalized) {
                throw new _common.BadRequestException('要开登录账号，请先填手机号');
            }
            if (rawPassword.trim().length < 6) {
                throw new _common.BadRequestException('登录密码至少 6 位');
            }
            const passwordHash = await _bcryptjs.hash(rawPassword, 10);
            if (customerId) {
                await this.db.execute((0, _drizzleorm.sql)`UPDATE customers SET password_hash = ${passwordHash}, reset_token = null, reset_token_expires = null, _updated_at = CURRENT_TIMESTAMP
              WHERE id = ${customerId}`);
            } else {
                const created = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO customers (phone, password_hash, full_name, status, country_code)
              VALUES (${phoneNormalized}, ${passwordHash}, ${displayName}, 'active', ${String(dto.countryCode || '971')})
              RETURNING id`);
                customerId = created[0].id;
            }
        }
        const rating = Number(dto.rating) > 0 ? Number(dto.rating) : 5.0;
        const sortOrder = Number(dto.sortOrder ?? dto.sort_order ?? 0) || 0;
        // 注意：photos 是 text[] 列。原始 sql 模板里直接穿插 JS 数组会被 Drizzle
        // 展开成 ($n, $n) 行构造器（42804），必须用 ARRAY[...]::text[] 字面量。
        const rows = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technicians (customer_id, display_name, avatar_url, bio, service_type, whatsapp, photos, photo_access, rating, review_count, status, sort_order, is_active, approved_at, verification_video)
          VALUES (${customerId}, ${displayName}, ${avatarUrl}, ${dto.bio || null}, ${dto.serviceType || 'massage'}, ${dto.whatsapp || null}, ${this.pgTextArray(galleryPhotos)}, ${dto.photoAccess === 'partial' ? 'partial' : 'all'}, ${rating}, 0, 'pending', ${sortOrder}, ${dto.isActive !== false}, NULL, ${String(dto.verificationVideo || dto.verification_video || '').trim() || null})
          RETURNING id, display_name, status, customer_id`);
        const technicianId = rows[0].id;
        if (Array.isArray(dto.services) && dto.services.length > 0) {
            for (const s of this.normalizeServices(dto.services)){
                await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_services (technician_id, name_en, name_zh, name_ar, price_aed, duration_minutes)
              VALUES (${technicianId}, ${s.nameEn}, ${s.nameZh}, ${s.nameAr}, ${s.priceAed}, ${s.durationMinutes})`);
            }
        } else {
            // 未传服务明细但填了价格：自动建一条默认按摩服务，保证客户能看到价格并预约
            const fallbackPrice = Number(dto.priceAed ?? dto.price ?? 0);
            if (fallbackPrice > 0) {
                await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_services (technician_id, name_en, name_zh, name_ar, price_aed, duration_minutes)
              VALUES (${technicianId}, 'Massage', '按摩', 'تدليك', ${fallbackPrice}, 60)`);
            }
        }
        return rows[0];
    }
    async adminSetTechnicianPhotoAccess(id, photoAccess) {
        if (![
            'all',
            'partial'
        ].includes(photoAccess)) {
            throw new _common.BadRequestException('授权范围仅支持 all / partial');
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET photo_access = ${photoAccess}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${id}
          RETURNING id, display_name, photo_access, photos`);
        if (rows.length === 0) throw new _common.NotFoundException('技师不存在');
        return rows[0];
    }
    // ── admin: banners ──────────────────────────────────────────
    async adminListBanners() {
        return this.db.execute((0, _drizzleorm.sql)`SELECT id, image_url, link, title, sort_order, is_active, _created_at FROM banners ORDER BY sort_order ASC, _created_at ASC`);
    }
    bannerPatch(dto) {
        const patch = {};
        if (dto.imageUrl !== undefined || dto.image_url !== undefined) {
            const v = String(dto.imageUrl ?? dto.image_url ?? '').trim();
            if (!v) throw new _common.BadRequestException('轮播图片不能为空');
            patch.image_url = v;
        }
        if (dto.title !== undefined) patch.title = dto.title || null;
        if (dto.link !== undefined) patch.link = dto.link || null;
        if (dto.sortOrder !== undefined || dto.sort_order !== undefined) patch.sort_order = Number(dto.sortOrder ?? dto.sort_order ?? 0);
        if (dto.isActive !== undefined) patch.is_active = dto.isActive !== false;
        return Object.keys(patch).length ? patch : null;
    }
    async adminCreateBanner(dto) {
        const imageUrl = String(dto.imageUrl || dto.image_url || '').trim();
        if (!imageUrl) throw new _common.BadRequestException('轮播图片不能为空');
        const rows = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO banners (image_url, link, title, sort_order, is_active)
          VALUES (${imageUrl}, ${dto.link || null}, ${dto.title || null}, ${Number(dto.sortOrder ?? dto.sort_order ?? 0)}, ${dto.isActive !== false})
          RETURNING id, image_url, link, title, sort_order, is_active`);
        return rows[0];
    }
    async adminUpdateBanner(id, dto) {
        const patch = this.bannerPatch(dto);
        if (!patch) throw new _common.BadRequestException('没有需要更新的字段');
        const sets = Object.entries(patch).map(([k, v])=>(0, _drizzleorm.sql)`${_drizzleorm.sql.raw(k)} = ${v}`);
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE banners SET ${_drizzleorm.sql.join(sets, (0, _drizzleorm.sql)`, `)} WHERE id = ${id}
          RETURNING id, image_url, link, title, sort_order, is_active`);
        if (rows.length === 0) throw new _common.NotFoundException('轮播图不存在');
        return rows[0];
    }
    async adminDeleteBanner(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`DELETE FROM banners WHERE id = ${id} RETURNING id`);
        if (rows.length === 0) throw new _common.NotFoundException('轮播图不存在');
    }
    // ── admin: technicians update / delete ──────────────────────
    async adminUpdateTechnician(id, dto) {
        const patch = {};
        if (dto.displayName !== undefined || dto.display_name !== undefined) {
            const v = String(dto.displayName ?? dto.display_name ?? '').trim();
            if (!v) throw new _common.BadRequestException('技师姓名不能为空');
            patch.display_name = v;
        }
        if (dto.avatarUrl !== undefined || dto.avatar_url !== undefined) patch.avatar_url = dto.avatarUrl ?? dto.avatar_url ?? null;
        if (dto.bio !== undefined) patch.bio = dto.bio || null;
        if (dto.serviceType !== undefined || dto.service_type !== undefined) patch.service_type = dto.serviceType ?? dto.service_type ?? 'massage';
        if (dto.whatsapp !== undefined) patch.whatsapp = dto.whatsapp || null;
        if (dto.photos !== undefined) {
            const photos = Array.isArray(dto.photos) ? dto.photos : String(dto.photos || '').split(/[,，\n]/);
            // text[] 列必须用 ARRAY[...]::text[] 字面量，直接传 JS 数组会被展开成行构造器（42804）
            patch.photos = this.pgTextArray(photos);
            if (!patch.avatar_url && dto.avatarUrl === undefined && dto.avatar_url === undefined) {
                const first = photos.map((p)=>String(p || '').trim()).filter(Boolean)[0];
                if (first) patch.avatar_url = first;
            }
        }
        if (dto.photoAccess !== undefined) patch.photo_access = dto.photoAccess === 'partial' ? 'partial' : 'all';
        if (dto.verificationVideo !== undefined || dto.verification_video !== undefined) {
            patch.verification_video = String(dto.verificationVideo ?? dto.verification_video ?? '').trim() || null;
        }
        if (dto.rating !== undefined) patch.rating = Number(dto.rating) || 0;
        if (dto.reviewCount !== undefined || dto.review_count !== undefined) patch.review_count = Number(dto.reviewCount ?? dto.review_count ?? 0) || 0;
        if (dto.isActive !== undefined) patch.is_active = dto.isActive !== false;
        if (dto.sortOrder !== undefined || dto.sort_order !== undefined) patch.sort_order = Number(dto.sortOrder ?? dto.sort_order ?? 0);
        if (Object.keys(patch).length === 0 && !dto.services) throw new _common.BadRequestException('没有需要更新的字段');
        if (Object.keys(patch).length > 0) {
            const sets = Object.entries(patch).map(([k, v])=>(0, _drizzleorm.sql)`${_drizzleorm.sql.raw(k)} = ${v}`);
            const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET ${_drizzleorm.sql.join(sets, (0, _drizzleorm.sql)`, `)}, _updated_at = CURRENT_TIMESTAMP
            WHERE id = ${id}
            RETURNING id, display_name, status`);
            if (rows.length === 0) throw new _common.NotFoundException('技师不存在');
        } else {
            const chk = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM technicians WHERE id = ${id}`);
            if (chk.length === 0) throw new _common.NotFoundException('技师不存在');
        }
        // 可选：重建服务与价格（min_price 由 technician_services 实时计算）
        if (Array.isArray(dto.services)) {
            await this.db.execute((0, _drizzleorm.sql)`DELETE FROM technician_services WHERE technician_id = ${id}`);
            for (const s of this.normalizeServices(dto.services)){
                await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_services (technician_id, name_en, name_zh, name_ar, price_aed, duration_minutes, is_active)
              VALUES (${id}, ${s.nameEn.slice(0, 255)}, ${s.nameZh.slice(0, 255)}, ${s.nameAr.slice(0, 255)}, ${s.priceAed}, ${s.durationMinutes}, true)`);
            }
        }
        return this.adminGetTechnician(id);
    }
    // 后台专用：返回完整照片与绑定的登录账号信息（不再按 photo_access 裁剪）
    async adminGetTechnician(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT t.id, t.customer_id, t.display_name, t.avatar_url, t.bio, t.service_type, t.whatsapp, t.photos,
                 t.photo_access, t.rating, t.review_count, t.status, t.is_active, t.sort_order, t.verification_video,
                 t.customer_id, c.phone AS customer_phone, c.full_name AS customer_name,
                 c.status AS account_status
          FROM technicians t LEFT JOIN customers c ON t.customer_id = c.id
          WHERE t.id = ${id}`);
        if (rows.length === 0) throw new _common.NotFoundException('技师不存在');
        const services = await this.db.execute((0, _drizzleorm.sql)`SELECT id, name_en, name_zh, name_ar, price_aed, duration_minutes, is_active
          FROM technician_services WHERE technician_id = ${id}
          ORDER BY _created_at ASC`);
        return {
            ...rows[0],
            services
        };
    }
    async adminDeleteTechnician(id) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`DELETE FROM technicians WHERE id = ${id} RETURNING id`);
        if (rows.length === 0) throw new _common.NotFoundException('技师不存在');
        // 级联清理：删除技师的价目表，并把历史预约与该技师解绑（保留订单记录本身）
        await this.db.execute((0, _drizzleorm.sql)`DELETE FROM technician_services WHERE technician_id = ${id}`);
        await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET technician_id = NULL WHERE technician_id = ${id}`);
    }
    // 后台：启用 / 禁用技师账号（同时停用其绑定的登录账号，禁止登录）
    async adminSetTechnicianActive(id, isActive) {
        const active = isActive !== false;
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET is_active = ${active}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${id}
          RETURNING id, display_name, is_active, customer_id`);
        if (rows.length === 0) throw new _common.NotFoundException('技师不存在');
        if (rows[0].customer_id) {
            await this.db.execute((0, _drizzleorm.sql)`UPDATE customers SET status = ${active ? 'active' : 'disabled'}, _updated_at = CURRENT_TIMESTAMP
            WHERE id = ${rows[0].customer_id}`);
        }
        return this.adminGetTechnician(id);
    }
    // 后台：修改技师登录账号资料（手机号 / 账号姓名 / 密码）
    async adminSetTechnicianAccount(id, dto) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, customer_id, display_name FROM technicians WHERE id = ${id}`);
        if (rows.length === 0) throw new _common.NotFoundException('技师不存在');
        let customerId = rows[0].customer_id;
        if (!customerId) {
            // 老档案（后台手动录入、无登录账号）：补齐时顺手开通会员账号并绑定
            const phone = String(dto.phone || '').replace(/[^0-9+]/g, '').trim();
            const pwd = String(dto.password || '');
            if (!phone || pwd.trim().length < 6) {
                throw new _common.BadRequestException('该技师还没有登录账号，请同时填写登录手机号和至少 6 位密码来开通');
            }
            const existing = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM customers WHERE phone = ${phone} LIMIT 1`);
            if (existing.length > 0) {
                customerId = existing[0].id;
            } else {
                const passwordHash = await _bcryptjs.hash(pwd, 10);
                const created = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO customers (phone, password_hash, full_name, status, country_code)
              VALUES (${phone}, ${passwordHash}, ${String(dto.fullName || rows[0].display_name || '').trim() || null}, 'active', '+971')
              RETURNING id`);
                customerId = created[0].id;
            }
            await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET customer_id = ${customerId}, _updated_at = CURRENT_TIMESTAMP WHERE id = ${id}`);
        }
        const patch = {};
        if (dto.phone !== undefined) {
            const phone = String(dto.phone || '').replace(/[^0-9+]/g, '').trim();
            if (!phone) throw new _common.BadRequestException('登录手机号不能为空');
            const dup = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM customers WHERE phone = ${phone} AND id <> ${customerId} LIMIT 1`);
            if (dup.length > 0) throw new _common.BadRequestException('该手机号已被其他账号占用');
            patch.phone = phone;
        }
        if (dto.fullName !== undefined) {
            const name = String(dto.fullName || '').trim();
            if (!name) throw new _common.BadRequestException('账号姓名不能为空');
            patch.full_name = name;
        }
        if (dto.password !== undefined) {
            const pwd = String(dto.password || '');
            if (pwd.trim().length < 6) throw new _common.BadRequestException('密码至少 6 位');
            patch.password_hash = await _bcryptjs.hash(pwd, 10);
            patch.reset_token = null;
            patch.reset_token_expires = null;
        }
        if (Object.keys(patch).length === 0) throw new _common.BadRequestException('没有需要更新的账号字段');
        const sets = Object.entries(patch).map(([k, v])=>(0, _drizzleorm.sql)`${_drizzleorm.sql.raw(k)} = ${v}`);
        await this.db.execute((0, _drizzleorm.sql)`UPDATE customers SET ${_drizzleorm.sql.join(sets, (0, _drizzleorm.sql)`, `)}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${customerId}`);
        return this.adminGetTechnician(id);
    }
    async adminSetTechnicianStatus(id, status) {
        if (![
            'approved',
            'rejected',
            'suspended'
        ].includes(status)) {
            throw new _common.BadRequestException('状态仅支持 approved / rejected / suspended');
        }
        if (status === 'approved') {
            // 上线前必须已设置服务与价格，否则客户预约时无价格可选
            const svc = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM technician_services WHERE technician_id = ${id} AND is_active = true AND price_aed > 0`);
            const n = Number(svc[0]?.n ?? 0);
            if (n === 0) {
                // 技师申请时没填价格：审批通过自动铺迪拜常规菜单，避免卡在「没有价格不能上线」
                for (const s of DEFAULT_MASSAGE_SERVICES){
                    await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_services (technician_id, name_en, name_zh, name_ar, price_aed, duration_minutes, is_active)
                VALUES (${id}, ${s.nameEn}, ${s.nameZh}, ${s.nameAr}, ${s.priceAed}, ${s.durationMinutes}, true)`);
                }
            }
            // 本人照片是硬门槛：一张都没有不允许通过（前端有提示，服务端再兜一层）
            const ph = await this.db.execute((0, _drizzleorm.sql)`SELECT coalesce(array_length(photos, 1), 0) AS n, avatar_url FROM technicians WHERE id = ${id}`);
            const pn = Number(ph[0]?.n ?? 0);
            const avatar = ph[0]?.avatar_url;
            if (pn === 0 && !avatar) {
                throw new _common.BadRequestException('该技师没有上传本人照片，不能通过审核');
            }
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians
          SET status = ${status}, approved_at = CASE WHEN ${status} = 'approved' THEN CURRENT_TIMESTAMP ELSE approved_at END, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${id}
          RETURNING id, display_name, status, customer_id`);
        if (rows.length === 0) throw new _common.NotFoundException('技师不存在');
        if (rows[0].customer_id) {
            const label = status === 'approved' ? '已通过审核' : status === 'rejected' ? '未通过审核' : '已被暂停';
            await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
            VALUES ('customer', ${rows[0].customer_id}, '技师申请结果', ${`您的技师申请${label}。`}, 'technician', '/technician')`);
            await this.pushToUser(rows[0].customer_id, '技师申请结果', `您的技师申请${label}`);
        }
        return rows[0];
    }
    async adminListBookings(status) {
        if (status) {
            return this.db.execute((0, _drizzleorm.sql)`SELECT b.id, b.booking_no, b.customer_name, b.customer_phone, b.service_name, b.service_price_aed, b.duration_minutes, b.scheduled_at, b.notes, b.status, b._created_at,
                b.en_route_at, b.arrived_at, b.started_at, b.completed_at, b.returned_home_at,
                b.arrive_distance_m, b.leave_distance_m, b.geo_flag, b.overtime_minutes, b.overtime_fee_aed,
                t.display_name AS technician_name
            FROM bookings b LEFT JOIN technicians t ON b.technician_id = t.id
            WHERE b.status = ${status}
            ORDER BY b._created_at DESC`);
        }
        return this.db.execute((0, _drizzleorm.sql)`SELECT b.id, b.booking_no, b.customer_name, b.customer_phone, b.service_name, b.service_price_aed, b.duration_minutes, b.scheduled_at, b.notes, b.status, b._created_at,
              b.en_route_at, b.arrived_at, b.started_at, b.completed_at, b.returned_home_at,
              b.arrive_distance_m, b.leave_distance_m, b.geo_flag, b.overtime_minutes, b.overtime_fee_aed,
              t.display_name AS technician_name
          FROM bookings b LEFT JOIN technicians t ON b.technician_id = t.id
          ORDER BY b._created_at DESC`);
    }
    async adminSetBookingStatus(id, status) {
        if (![
            'confirmed',
            'completed',
            'cancelled'
        ].includes(status)) {
            throw new _common.BadRequestException('状态仅支持 confirmed / completed / cancelled');
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET status = ${status}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${id}
          RETURNING id, booking_no, status, customer_id, customer_name, service_name`);
        if (rows.length === 0) throw new _common.NotFoundException('预约不存在');
        if (rows[0].customer_id) {
            const label = status === 'confirmed' ? '已确认' : status === 'completed' ? '已完成' : '已取消';
            await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
            VALUES ('customer', ${rows[0].customer_id}, '预约状态更新', ${`您的预约（${rows[0].service_name}）${label}。`}, 'booking', '/bookings')`);
            await this.pushToUser(rows[0].customer_id, '预约状态更新', `您的预约「${rows[0].service_name}」${label}`);
        }
        return rows[0];
    }
    async adminStats() {
        const techs = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM technicians WHERE status = 'pending'`);
        const bookings = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM bookings WHERE status = 'pending'`);
        const today = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM bookings WHERE status = 'pending' AND scheduled_at >= CURRENT_DATE`);
        const allBookings = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM bookings`);
        const allTechs = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM technicians`);
        const customers = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM customers`);
        return {
            pendingTechnicians: techs[0].n,
            pendingBookings: bookings[0].n,
            todayBookings: today[0].n,
            totalBookings: allBookings[0].n,
            totalTechnicians: allTechs[0].n,
            totalCustomers: customers[0].n
        };
    }
    async notifyAdmins(title, body, category, link) {
        try {
            const admins = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM admins WHERE is_active = true`);
            for (const a of admins){
                await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
              VALUES ('admin', ${a.id}, ${title}, ${body}, ${category}, ${link})`);
                await this.pushToUser(a.id, title, body, link);
            }
        } catch (e) {
        // never break business flow
        }
    }
    async broadcastToCustomers(title, body, category = 'promo', link = '/') {
        const customers = await this.db.execute((0, _drizzleorm.sql)`SELECT id FROM customers WHERE status = 'active'`);
        for (const c of customers){
            await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
            VALUES ('customer', ${c.id}, ${title}, ${body}, ${category}, ${link})`);
            await this.pushToUser(c.id, title, body, link);
        }
        return {
            ok: true,
            sent: customers.length
        };
    }
    // ═══════════════════════════════════════════════════════════
    // 技师工作台：班次 → 接单 → 出发 → 到达 → 服务 → 收款 → 返程 → 回住所
    // ═══════════════════════════════════════════════════════════
    async requireTechByCustomer(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, display_name, status, is_online, shift_started_at, avatar_url, commission_rate
          FROM technicians WHERE customer_id = ${customerId} LIMIT 1`);
        if (rows.length === 0) throw new _common.NotFoundException('当前账号还没有技师档案');
        return rows[0];
    }
    async techSetShift(customerId, online) {
        const tech = await this.requireTechByCustomer(customerId);
        if (online && tech.status !== 'approved') {
            throw new _common.BadRequestException('技师尚未通过审核，暂不能上线接单');
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians
          SET is_online = ${online},
              shift_started_at = ${online ? (0, _drizzleorm.sql)`CURRENT_TIMESTAMP` : null},
              last_seen_at = CURRENT_TIMESTAMP
          WHERE id = ${tech.id}
          RETURNING id, is_online, shift_started_at`);
        return rows[0];
    }
    async techHeartbeat(customerId) {
        const tech = await this.requireTechByCustomer(customerId);
        await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET last_seen_at = CURRENT_TIMESTAMP WHERE id = ${tech.id}`);
        return {
            ok: true
        };
    }
    async techWorkbench(customerId) {
        const techs = await this.db.execute((0, _drizzleorm.sql)`SELECT id, display_name, status, is_online, shift_started_at, avatar_url, photos,
                 COALESCE(commission_rate, 0.6)::float AS commission_rate
          FROM technicians WHERE customer_id = ${customerId} LIMIT 1`);
        if (techs.length === 0) return {
            technician: null,
            bookings: [],
            alerts: 0,
            today: {}
        };
        const t = techs[0];
        const bookings = await this.db.execute((0, _drizzleorm.sql)`SELECT b.id, b.booking_no, b.customer_name, b.customer_phone, b.service_name,
                 b.service_price_aed, b.duration_minutes, b.scheduled_at, b.notes, b.status,
                 b.accepted_at, b.en_route_at, b.arrived_at, b.started_at, b.completed_at, b.returned_home_at,
                 b.cash_collected_aed, b.extension_minutes, b.extension_fee_aed,
                 b.coupon_code, b.discount_aed, b.settlement_note, b._created_at,
                 b.arrive_distance_m, b.leave_distance_m, b.geo_flag, b.overtime_minutes, b.overtime_fee_aed
          FROM bookings b
          WHERE b.technician_id = ${t.id}
          ORDER BY b.scheduled_at DESC
          LIMIT 60`);
        const stats = await this.db.execute((0, _drizzleorm.sql)`SELECT
            count(*) FILTER (WHERE b.completed_at::date = CURRENT_DATE)::int AS done_today,
            COALESCE(sum(b.cash_collected_aed) FILTER (WHERE b.completed_at::date = CURRENT_DATE), 0)::float AS cash_today,
            COALESCE(sum(b.service_price_aed + COALESCE(b.extension_fee_aed, 0)) FILTER (WHERE b.completed_at::date = CURRENT_DATE), 0)::float AS gross_today,
            COALESCE(sum(b.discount_aed) FILTER (WHERE b.completed_at::date = CURRENT_DATE), 0)::float AS discount_today,
            count(*) FILTER (WHERE b.status = 'pending')::int AS pending_count
          FROM bookings b WHERE b.technician_id = ${t.id}`);
        const alerts = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM technician_alerts WHERE technician_id = ${t.id} AND status = 'open'`);
        return {
            technician: t,
            bookings,
            stats: stats[0] || {},
            alerts: alerts[0]?.n || 0
        };
    }
    async techAcceptBooking(customerId, bookingId) {
        const tech = await this.requireTechByCustomer(customerId);
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings
          SET status = 'accepted', accepted_at = CURRENT_TIMESTAMP, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${bookingId} AND technician_id = ${tech.id} AND status = 'pending'
          RETURNING id, booking_no, status, accepted_at`);
        if (rows.length === 0) throw new _common.BadRequestException('该预约不存在或已被处理');
        await this.notifyAdmins('技师已接单', `${tech.display_name} 已接受预约 ${rows[0].booking_no}`, 'booking', '/admin/bookings');
        return rows[0];
    }
    async techUpdateBookingStatus(customerId, bookingId, status) {
        const tech = await this.requireTechByCustomer(customerId);
        const allowed = {
            pending: [
                'accepted'
            ],
            accepted: [
                'en_route',
                'cancelled'
            ],
            en_route: [
                'arrived'
            ],
            arrived: [
                'in_service'
            ],
            in_service: [
                'completed'
            ],
            completed: [
                'returning'
            ],
            returning: [
                'home'
            ]
        };
        const current = await this.db.execute((0, _drizzleorm.sql)`SELECT id, status, booking_no FROM bookings WHERE id = ${bookingId} AND technician_id = ${tech.id}`);
        if (current.length === 0) throw new _common.NotFoundException('预约不存在');
        const from = String(current[0].status || '');
        if (!(allowed[from] || []).includes(status)) {
            throw new _common.BadRequestException(`不能从 ${from} 直接变成 ${status}`);
        }
        const tsColumn = {
            accepted: 'accepted_at',
            en_route: 'en_route_at',
            arrived: 'arrived_at',
            in_service: 'started_at',
            completed: 'completed_at',
            home: 'returned_home_at'
        };
        if (tsColumn[status]) {
            await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET status = ${status}, ${_drizzleorm.sql.raw(tsColumn[status])} = CURRENT_TIMESTAMP, _updated_at = CURRENT_TIMESTAMP WHERE id = ${bookingId}`);
        } else {
            await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET status = ${status}, _updated_at = CURRENT_TIMESTAMP WHERE id = ${bookingId}`);
        }
        if (status === 'en_route') {
            await this.notifyAdmins('技师已出发', `${tech.display_name} 已出发前往 ${current[0].booking_no}`, 'booking', '/admin/dispatch');
        }
        if (status === 'arrived') {
            await this.notifyAdmins('技师已到达', `${tech.display_name} 已到达客户地点（${current[0].booking_no}）`, 'booking', '/admin/dispatch');
        }
        return {
            ok: true,
            status
        };
    }
    /** 按券码真实核销：校验券库 → 算抵扣 → 扣掉会员手上的券 + 累加使用次数 */ async redeemCouponForBooking(codeRaw, customerId, baseAmount) {
        const code = String(codeRaw || '').trim().toUpperCase();
        if (!code) throw new _common.BadRequestException('请填写券码');
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, code, name_zh, name_en, type, value, min_spend_aed, max_discount_aed,
                 total_usage_limit, per_customer_limit, used_count, is_active, valid_from, valid_to
          FROM coupons WHERE upper(code) = ${code} LIMIT 1`);
        if (rows.length === 0) throw new _common.BadRequestException('券码不存在');
        const c = rows[0];
        const now = new Date();
        if (c.is_active === false) throw new _common.BadRequestException('这张券已停用');
        if (c.valid_from && now < new Date(String(c.valid_from))) throw new _common.BadRequestException('这张券还没到生效时间');
        if (c.valid_to && now > new Date(String(c.valid_to))) throw new _common.BadRequestException('这张券已过期');
        if (c.total_usage_limit !== null && Number(c.used_count) >= Number(c.total_usage_limit)) {
            throw new _common.BadRequestException('这张券的使用次数已用完');
        }
        const minSpend = Number(c.min_spend_aed || 0);
        if (minSpend > 0 && baseAmount < minSpend) {
            throw new _common.BadRequestException(`这张券要求消费满 AED ${minSpend}，当前金额 AED ${baseAmount.toFixed(2)}`);
        }
        const type = String(c.type || 'fixed').toLowerCase();
        let discount = type === 'percentage' || type === 'percent' ? baseAmount * Number(c.value || 0) / 100 : Number(c.value || 0);
        if (c.max_discount_aed !== null && c.max_discount_aed !== undefined) {
            discount = Math.min(discount, Number(c.max_discount_aed));
        }
        discount = Math.round(Math.min(discount, baseAmount) * 100) / 100;
        // 每人限用次数（按已用该券码的历史订单计，公共码也管得住）
        const perLimit = c.per_customer_limit === null || c.per_customer_limit === undefined ? 1 : Number(c.per_customer_limit);
        if (customerId && perLimit > 0) {
            const usedRows = await this.db.execute((0, _drizzleorm.sql)`SELECT count(*)::int AS n FROM bookings
            WHERE customer_id = ${customerId} AND upper(coupon_code) = ${code}`);
            if (Number(usedRows[0]?.n || 0) >= perLimit) {
                throw new _common.BadRequestException('这位客户已经用过这张券了（每人限用次数已满）');
            }
        }
        // 优先核销这个会员手上的券，没有发放记录就是公共码，只累加次数
        const used = await this.db.execute((0, _drizzleorm.sql)`UPDATE coupon_grants SET status = 'used', used_at = CURRENT_TIMESTAMP
          WHERE id = (
            SELECT cg.id FROM coupon_grants cg
            WHERE cg.coupon_id = ${c.id} AND cg.status = 'granted'
              AND (cg.customer_id = ${customerId} OR cg.customer_id IS NULL)
            ORDER BY cg._created_at ASC LIMIT 1
          )
          RETURNING id`);
        await this.db.execute((0, _drizzleorm.sql)`UPDATE coupons SET used_count = used_count + 1, _updated_at = CURRENT_TIMESTAMP WHERE id = ${c.id}`);
        return {
            code: String(c.code),
            name: String(c.name_zh || c.name_en || c.code),
            discount,
            grantId: used[0]?.id || null
        };
    }
    async techSettleBooking(customerId, bookingId, dto) {
        const tech = await this.requireTechByCustomer(customerId);
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, status, service_price_aed, booking_no, coupon_code, customer_id, discount_aed,
                 extension_minutes, extension_fee_aed, overtime_minutes, overtime_fee_aed
          FROM bookings WHERE id = ${bookingId} AND technician_id = ${tech.id}`);
        if (rows.length === 0) throw new _common.NotFoundException('预约不存在');
        const b = rows[0];
        const bStatus = String(b.status || '');
        if (![
            'completed',
            'returning',
            'home'
        ].includes(bStatus)) {
            throw new _common.BadRequestException('请先点「服务完成」，再填写收款');
        }
        const num = (v)=>Number.isFinite(Number(v)) ? Math.max(0, Number(v)) : 0;
        const cash = num(dto.cash);
        // 服务中加钟已经写入订单：结算只能等于或高于系统记录的加钟，不能改成 0 逃费
        const chargedOtMin = Math.round(num(b.overtime_minutes));
        const chargedOtFee = num(b.overtime_fee_aed);
        const extMinutes = Math.max(Math.round(num(dto.extensionMinutes)), chargedOtMin);
        const extFee = Math.max(num(dto.extensionFee), chargedOtFee);
        const coupon = String(dto.couponCode || '').trim().toUpperCase() || null;
        const note = String(dto.note || '').trim() || null;
        const base = Number(b.service_price_aed || 0) + extFee;
        // 券必须真的核销：已核销过的单不允许换券再核销
        if (b.coupon_code && coupon && String(b.coupon_code).toUpperCase() !== coupon) {
            throw new _common.BadRequestException('这一单已经用过券了，不能换另一张券');
        }
        let discount = num(dto.discount);
        let couponLabel = null;
        const alreadyRedeemed = !!coupon && !!b.coupon_code && String(b.coupon_code).toUpperCase() === coupon;
        if (coupon && alreadyRedeemed) {
            discount = Number(b.discount_aed || 0);
            couponLabel = `${coupon}（已核销，抵 AED ${discount.toFixed(2)}）`;
        } else if (coupon) {
            const result = await this.redeemCouponForBooking(coupon, b.customer_id || null, base);
            discount = result.discount; // 抵扣金额以券库为准，不信任前端传值
            couponLabel = `${result.code}（${result.name}，抵 AED ${discount.toFixed(2)}）`;
        }
        const total = Math.max(0, Math.round((base - discount) * 100) / 100);
        await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET cash_collected_aed = ${cash}, extension_minutes = ${extMinutes},
              extension_fee_aed = ${extFee}, coupon_code = ${coupon}, discount_aed = ${discount},
              settlement_note = ${note}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${bookingId}`);
        await this.notifyAdmins('技师已收款', `${tech.display_name} · ${b.booking_no}：现金 AED ${cash.toFixed(2)}${extFee > 0 ? `，加钟 ${extMinutes} 分钟 AED ${extFee.toFixed(2)}` : ''}${couponLabel ? `，券 ${couponLabel}` : ''}`, 'settlement', '/admin/dispatch');
        return {
            ok: true,
            base,
            total,
            cash,
            due: Math.max(0, total - cash),
            extensionMinutes: extMinutes,
            discount,
            coupon: couponLabel
        };
    }
    /** 按日聚合某技师的数据（服务单量 / 营业额 / 现金 / 加钟 / 折扣 / 提成 / 应上交） */ async summarizeTechDay(technicianId, date) {
        const dayFilter = date ? (0, _drizzleorm.sql)`b.completed_at::date = ${date}::date` : (0, _drizzleorm.sql)`b.completed_at::date = CURRENT_DATE`;
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT
            count(*)::int AS orders_count,
            COALESCE(sum(b.service_price_aed + COALESCE(b.extension_fee_aed, 0)), 0)::float AS gross,
            COALESCE(sum(b.cash_collected_aed), 0)::float AS cash,
            COALESCE(sum(b.extension_fee_aed), 0)::float AS extension,
            COALESCE(sum(b.discount_aed), 0)::float AS discount
          FROM bookings b
          WHERE b.technician_id = ${technicianId} AND b.status IN ('completed', 'returning', 'home')
            AND ${dayFilter}`);
        const s = rows[0] || {};
        const rateRows = await this.db.execute((0, _drizzleorm.sql)`SELECT COALESCE(commission_rate, 0.6)::float AS rate FROM technicians WHERE id = ${technicianId}`);
        const rate = Number(rateRows[0]?.rate ?? 0.6);
        const gross = Number(s.gross || 0);
        const cash = Number(s.cash || 0);
        const commission = Math.round(gross * rate * 100) / 100;
        const handover = Math.round((cash - commission) * 100) / 100;
        // 欠平台的保证金 / 平台费：允许后缴，先从账面上显示，后续从收入抵扣
        const dueRows = await this.db.execute((0, _drizzleorm.sql)`SELECT COALESCE(sum(amount_aed), 0)::float AS due
          FROM technician_payments
          WHERE technician_id = ${technicianId} AND status IN ('pending', 'rejected')`);
        const dueAed = Math.round(Number(dueRows[0]?.due || 0) * 100) / 100;
        return {
            date: date || new Date().toISOString().slice(0, 10),
            ordersCount: Number(s.orders_count || 0),
            gross,
            cash,
            extension: Number(s.extension || 0),
            discount: Number(s.discount || 0),
            commissionRate: rate,
            commission,
            handover,
            dueAed
        };
    }
    async techDaySettlement(customerId) {
        const tech = await this.requireTechByCustomer(customerId);
        const summary = await this.summarizeTechDay(tech.id);
        const records = await this.db.execute((0, _drizzleorm.sql)`SELECT id, settle_date, status, note, submitted_at, confirmed_at, handover_aed, commission_aed
          FROM technician_settlements
          WHERE technician_id = ${tech.id} AND settle_date = CURRENT_DATE LIMIT 1`);
        return {
            summary,
            record: records[0] || null
        };
    }
    /** 技师点「交班结算」：把今天的账提交给后台确认 */ async techSubmitDay(customerId, dto) {
        const tech = await this.requireTechByCustomer(customerId);
        const summary = await this.summarizeTechDay(tech.id);
        if (summary.ordersCount === 0) {
            throw new _common.BadRequestException('今天还没有已完成的订单，暂无可结算的账');
        }
        const note = String(dto?.note || '').trim().slice(0, 500) || null;
        const rows = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_settlements
            (technician_id, settle_date, orders_count, gross_aed, cash_aed, extension_aed, discount_aed,
             commission_rate, commission_aed, handover_aed, status, note, submitted_at)
          VALUES (${tech.id}, CURRENT_DATE, ${summary.ordersCount}, ${summary.gross}, ${summary.cash},
             ${summary.extension}, ${summary.discount}, ${summary.commissionRate}, ${summary.commission},
             ${summary.handover}, 'submitted', ${note}, CURRENT_TIMESTAMP)
          ON CONFLICT (technician_id, settle_date) DO UPDATE SET
            orders_count = EXCLUDED.orders_count, gross_aed = EXCLUDED.gross_aed, cash_aed = EXCLUDED.cash_aed,
            extension_aed = EXCLUDED.extension_aed, discount_aed = EXCLUDED.discount_aed,
            commission_rate = EXCLUDED.commission_rate, commission_aed = EXCLUDED.commission_aed,
            handover_aed = EXCLUDED.handover_aed, note = EXCLUDED.note,
            status = 'submitted', submitted_at = CURRENT_TIMESTAMP, confirmed_at = NULL
          RETURNING id, settle_date, status, handover_aed, commission_aed`);
        await this.notifyAdmins('技师提交日结', `${tech.display_name} 提交 ${summary.date} 日结：${summary.ordersCount} 单，现金 AED ${summary.cash.toFixed(2)}，应上交 AED ${summary.handover.toFixed(2)}`, 'settlement', '/admin/dispatch');
        return {
            ok: true,
            summary,
            record: rows[0]
        };
    }
    async adminSettlements(date) {
        const day = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : new Date().toISOString().slice(0, 10);
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT t.id AS technician_id, t.display_name, t.avatar_url, t.is_online,
                 COALESCE(s.status, 'open') AS status, s.id AS settlement_id, s.note,
                 s.submitted_at, s.confirmed_at,
                 COALESCE(b.orders_count, 0)::int AS orders_count,
                 COALESCE(b.gross, 0)::float AS gross,
                 COALESCE(b.cash, 0)::float AS cash,
                 COALESCE(b.extension, 0)::float AS extension,
                 COALESCE(b.discount, 0)::float AS discount,
                 COALESCE(t.commission_rate, 0.6)::float AS commission_rate
          FROM technicians t
          LEFT JOIN technician_settlements s
            ON s.technician_id = t.id AND s.settle_date = ${day}::date
          LEFT JOIN (
            SELECT b.technician_id,
                   count(*)::int AS orders_count,
                   sum(b.service_price_aed + COALESCE(b.extension_fee_aed, 0))::float AS gross,
                   sum(b.cash_collected_aed)::float AS cash,
                   sum(b.extension_fee_aed)::float AS extension,
                   sum(b.discount_aed)::float AS discount
            FROM bookings b
            WHERE b.completed_at::date = ${day}::date AND b.status IN ('completed', 'returning', 'home')
            GROUP BY b.technician_id
          ) b ON b.technician_id = t.id
          WHERE t.status = 'approved' AND (b.orders_count IS NOT NULL OR s.id IS NOT NULL)
          ORDER BY b.cash DESC NULLS LAST, t.display_name ASC`);
        const list = rows.map((r)=>{
            const gross = Number(r.gross || 0);
            const cash = Number(r.cash || 0);
            const commission = Math.round(gross * Number(r.commission_rate || 0.6) * 100) / 100;
            return {
                technicianId: r.technician_id,
                displayName: r.display_name,
                avatarUrl: r.avatar_url,
                isOnline: r.is_online,
                status: r.status,
                settlementId: r.settlement_id,
                note: r.note,
                submittedAt: r.submitted_at,
                confirmedAt: r.confirmed_at,
                ordersCount: Number(r.orders_count || 0),
                gross,
                cash,
                extension: Number(r.extension || 0),
                discount: Number(r.discount || 0),
                commissionRate: Number(r.commission_rate || 0.6),
                commission,
                handover: Math.round((cash - commission) * 100) / 100
            };
        });
        const totals = list.reduce((acc, x)=>({
                orders: acc.orders + x.ordersCount,
                gross: acc.gross + x.gross,
                cash: acc.cash + x.cash,
                commission: acc.commission + x.commission,
                handover: acc.handover + x.handover
            }), {
            orders: 0,
            gross: 0,
            cash: 0,
            commission: 0,
            handover: 0
        });
        return {
            date: day,
            list,
            totals
        };
    }
    /** 后台确认日结：技师现金已上交 / 平台已付清 */ async adminConfirmSettlement(settlementId, adminId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE technician_settlements
          SET status = 'confirmed', confirmed_at = CURRENT_TIMESTAMP, confirmed_by = ${adminId || null}
          WHERE id = ${settlementId}
          RETURNING id, technician_id, settle_date, status`);
        if (rows.length === 0) throw new _common.NotFoundException('这条日结记录不存在');
        return {
            ok: true,
            record: rows[0]
        };
    }
    /** 后台直接按日生成/刷新全部技师的日结（技工没点提交也能对账） */ async adminGenerateSettlements(date) {
        const day = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : new Date().toISOString().slice(0, 10);
        const techs = await this.db.execute((0, _drizzleorm.sql)`SELECT DISTINCT b.technician_id FROM bookings b
          WHERE b.completed_at::date = ${day}::date AND b.status IN ('completed', 'returning', 'home')`);
        for (const row of techs){
            const summary = await this.summarizeTechDay(String(row.technician_id), day);
            await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_settlements
              (technician_id, settle_date, orders_count, gross_aed, cash_aed, extension_aed, discount_aed,
               commission_rate, commission_aed, handover_aed, status, submitted_at)
            VALUES (${row.technician_id}, ${day}::date, ${summary.ordersCount}, ${summary.gross}, ${summary.cash},
               ${summary.extension}, ${summary.discount}, ${summary.commissionRate}, ${summary.commission},
               ${summary.handover}, 'submitted', CURRENT_TIMESTAMP)
            ON CONFLICT (technician_id, settle_date) DO NOTHING`);
        }
        return this.adminSettlements(day);
    }
    async techSos(customerId, dto) {
        const tech = await this.requireTechByCustomer(customerId);
        const bookingId = dto?.bookingId || null;
        const note = String(dto?.note || '').slice(0, 500) || null;
        const lat = Number.isFinite(Number(dto?.lat)) ? Number(dto.lat) : null;
        const lng = Number.isFinite(Number(dto?.lng)) ? Number(dto.lng) : null;
        const rows = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_alerts (technician_id, booking_id, type, note, lat, lng)
          VALUES (${tech.id}, ${bookingId}, 'sos', ${note}, ${lat}, ${lng})
          RETURNING id, _created_at`);
        await this.notifyAdmins('🚨 技师 SOS 报警', `${tech.display_name} 触发了紧急报警${note ? `：${note}` : ''}`, 'sos', '/admin/dispatch');
        return {
            ok: true,
            alertId: rows[0].id
        };
    }
    async adminTechnicianLive() {
        const techs = await this.db.execute((0, _drizzleorm.sql)`SELECT t.id, t.customer_id, t.display_name, t.avatar_url, t.status, t.is_online, t.shift_started_at, t.last_seen_at,
                 (SELECT COALESCE(sum(b.cash_collected_aed), 0)::float FROM bookings b
                   WHERE b.technician_id = t.id AND b.completed_at::date = CURRENT_DATE) AS cash_today,
                 (SELECT count(*)::int FROM bookings b WHERE b.technician_id = t.id AND b.status = 'pending') AS pending_count
          FROM technicians t
          WHERE t.status = 'approved'
          ORDER BY t.is_online DESC, t.display_name ASC`);
        const active = await this.db.execute((0, _drizzleorm.sql)`SELECT id, technician_id, booking_no, status, customer_name, customer_phone, service_name,
                 scheduled_at, cash_collected_aed, accepted_at, en_route_at, arrived_at, started_at, completed_at,
                 enroute_lat, enroute_lng, arrive_lat, arrive_lng, leave_lat, leave_lng,
                 address_lat, address_lng, arrive_distance_m, leave_distance_m, geo_flag,
                 duration_minutes, overtime_minutes, overtime_fee_aed, extension_minutes, extension_fee_aed
          FROM bookings
          WHERE status NOT IN ('home', 'cancelled')
          ORDER BY scheduled_at ASC`);
        const alerts = await this.db.execute((0, _drizzleorm.sql)`SELECT a.id, a.type, a.note, a.lat, a.lng, a.status, a._created_at, t.display_name
          FROM technician_alerts a LEFT JOIN technicians t ON a.technician_id = t.id
          WHERE a.status = 'open' ORDER BY a._created_at DESC LIMIT 20`);
        return {
            technicians: techs,
            active,
            alerts
        };
    }
    async adminTechnicianAlerts(status) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT a.id, a.technician_id, a.booking_id, a.type, a.note, a.lat, a.lng, a.status, a._created_at,
                 t.display_name, t.whatsapp, t.avatar_url, c.phone AS technician_phone,
                 b.booking_no, b.customer_name, b.customer_phone, b.service_name, b.notes AS address,
                 b.address_lat, b.address_lng, b.status AS booking_status
          FROM technician_alerts a
          LEFT JOIN technicians t ON t.id = a.technician_id
          LEFT JOIN customers c ON c.id = t.customer_id
          LEFT JOIN bookings b ON b.id = a.booking_id
          WHERE (${status || 'open'} = 'all' OR a.status = ${status || 'open'})
          ORDER BY a._created_at DESC LIMIT 40`);
        return rows;
    }
    async adminResolveAlert(id, note) {
        await this.db.execute((0, _drizzleorm.sql)`UPDATE technician_alerts
          SET status = 'resolved', resolved_at = CURRENT_TIMESTAMP,
              handle_note = COALESCE(${note || null}, handle_note)
          WHERE id = ${id}`);
        return {
            ok: true
        };
    }
    /** 标记/取消标记假警：用于事后追责，不改变原始报警时间与内容 */ async adminFlagAlert(id, isFalse) {
        await this.db.execute((0, _drizzleorm.sql)`UPDATE technician_alerts SET is_false = ${!!isFalse} WHERE id = ${id}`);
        return {
            ok: true
        };
    }
    /**
   * 历史报警记录：按状态/技师/时间筛选，附带每位技师的报警统计与假警次数。
   */ async adminAlertHistory(params) {
        const status = params.status && params.status !== 'all' ? String(params.status) : null;
        const days = Math.min(Math.max(Number(params.days) || 90, 1), 3650);
        const techId = params.technicianId || null;
        const onlyFalse = !!params.onlyFalse;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT a.id, a.technician_id, a.booking_id, a.type, a.note, a.lat, a.lng,
             a.status, a.is_false, a.handle_note, a.resolved_at, a.resolved_by, a._created_at,
             t.display_name, t.whatsapp, t.avatar_url, t.bio, t.service_type, t.service_areas,
             t.rating, t.review_count, t.status AS technician_status, t.is_online, t.is_active,
             c.phone AS technician_phone, c.email AS technician_email,
             b.booking_no, b.customer_name, b.customer_phone, b.service_name,
             b.service_price_aed, b.duration_minutes, b.scheduled_at,
             b.notes AS address, b.notes, b.address_lat, b.address_lng, b.status AS booking_status
      FROM technician_alerts a
      LEFT JOIN technicians t ON t.id = a.technician_id
      LEFT JOIN customers c ON c.id = t.customer_id
      LEFT JOIN bookings b ON b.id = a.booking_id
      WHERE a._created_at >= CURRENT_TIMESTAMP - (${days} || ' days')::interval
        AND (${status}::text IS NULL OR a.status = ${status})
        AND (${techId}::text IS NULL OR a.technician_id = ${techId}::uuid)
        AND (${onlyFalse}::boolean = false OR a.is_false = true)
      ORDER BY a._created_at DESC
      LIMIT 300
    `);
        const stats = await this.db.execute((0, _drizzleorm.sql)`
      SELECT a.technician_id, COALESCE(t.display_name, '未知技师') AS display_name,
             t.whatsapp, c.phone AS technician_phone,
             count(*)::int AS total,
             count(*) FILTER (WHERE a.status = 'open')::int AS open_count,
             count(*) FILTER (WHERE a.is_false)::int AS false_count,
             max(a._created_at) AS last_at
      FROM technician_alerts a
      LEFT JOIN technicians t ON t.id = a.technician_id
      LEFT JOIN customers c ON c.id = t.customer_id
      WHERE a._created_at >= CURRENT_TIMESTAMP - (${days} || ' days')::interval
      GROUP BY a.technician_id, t.display_name, t.whatsapp, c.phone
      ORDER BY false_count DESC, total DESC
    `);
        const totals = {
            total: rows.length,
            open: rows.filter((r)=>r.status === 'open').length,
            falseAlarms: rows.filter((r)=>r.is_false).length,
            days
        };
        return {
            rows,
            stats,
            totals
        };
    }
    async adminForceOffline(techId) {
        await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET is_online = false, shift_started_at = NULL WHERE id = ${techId}`);
        return {
            ok: true
        };
    }
    // ══════════════════════ 到场定位 / 超时加钟 ══════════════════════
    /** 球面距离（米） */ distanceMeters(aLat, aLng, bLat, bLng) {
        const R = 6371000;
        const toRad = (d)=>d * Math.PI / 180;
        const dLat = toRad(bLat - aLat);
        const dLng = toRad(bLng - aLng);
        const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
        return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(h))));
    }
    /**
   * 技师打点：出发 / 到达 / 离开。必须带真实经纬度。
   * 距离客户地址超过 800 米直接标记 geo_flag，后台可见，作为是否真到场的依据。
   */ async techGeoPing(customerId, bookingId, dto) {
        const tech = await this.requireTechByCustomer(customerId);
        const phase = String(dto?.phase || '');
        if (![
            'enroute',
            'arrive',
            'leave'
        ].includes(phase)) {
            throw new _common.BadRequestException('phase 仅支持 enroute / arrive / leave');
        }
        const lat = Number(dto?.lat);
        const lng = Number(dto?.lng);
        const accuracy = Number(dto?.accuracy) || null;
        if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
            throw new _common.BadRequestException('必须先允许定位（GPS）才能打卡，否则无法确认是否到场');
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, status, address_lat, address_lng FROM bookings
          WHERE id = ${bookingId} AND technician_id = ${tech.id} LIMIT 1`);
        if (rows.length === 0) throw new _common.NotFoundException('预约不存在');
        const b = rows[0];
        const dist = b.address_lat != null && b.address_lng != null ? this.distanceMeters(Number(b.address_lat), Number(b.address_lng), lat, lng) : null;
        const far = dist != null && dist > 800;
        if (phase === 'enroute') {
            await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET status = 'en_route', en_route_at = CURRENT_TIMESTAMP,
              enroute_lat = ${lat}, enroute_lng = ${lng}, _updated_at = CURRENT_TIMESTAMP
            WHERE id = ${bookingId}`);
        } else if (phase === 'arrive') {
            await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET status = 'arrived', arrived_at = CURRENT_TIMESTAMP,
              arrive_lat = ${lat}, arrive_lng = ${lng}, arrive_accuracy = ${accuracy},
              arrive_distance_m = ${dist}, geo_flag = ${far ? 'arrived_far' : b.geo_flag || null},
              _updated_at = CURRENT_TIMESTAMP
            WHERE id = ${bookingId}`);
            if (far) {
                await this.notifyAdmins('技师到场距离异常', `${tech.display_name || '技师'} 点击「已到达」，但定位距离客户地址约 ${dist} 米，请核实。`, 'technician', '/admin/bookings');
            }
        } else {
            const d2 = b.address_lat != null && b.address_lng != null ? this.distanceMeters(Number(b.address_lat), Number(b.address_lng), lat, lng) : null;
            await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET leave_lat = ${lat}, leave_lng = ${lng}, leave_accuracy = ${accuracy},
              leave_distance_m = ${d2},
              geo_flag = ${d2 != null && d2 > 800 ? 'left_far' : b.geo_flag || null},
              _updated_at = CURRENT_TIMESTAMP
            WHERE id = ${bookingId}`);
        }
        return {
            ok: true,
            distanceMeters: dist,
            flagged: far
        };
    }
    /** 记录超时加钟：每满 30 分钟按 100 AED 计（可在结算时再改） */ async techSetOvertime(customerId, bookingId, dto) {
        const tech = await this.requireTechByCustomer(customerId);
        const minutes = Math.max(0, Math.min(600, Math.round(Number(dto?.minutes) || 0)));
        const fee = Math.ceil(minutes / 30) * 100;
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE bookings SET overtime_minutes = ${minutes}, overtime_fee_aed = ${fee},
              extension_minutes = ${minutes}, extension_fee_aed = ${fee}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${bookingId} AND technician_id = ${tech.id} AND status = 'in_service'
          RETURNING id, overtime_minutes, overtime_fee_aed, extension_minutes, extension_fee_aed`);
        if (rows.length === 0) throw new _common.BadRequestException('只有服务中的订单可以加钟，且加钟会自动记录并在收款时向客户收取');
        await this.notifyAdmins('技师申请加钟', `${tech.display_name || '技师'} 为预约加钟 ${minutes} 分钟，客户需补付 AED ${fee}，已计入该单收款。`, 'booking', '/admin/dispatch');
        return {
            ...rows[0],
            charged_to_customer: fee
        };
    }
    // ══════════════════════ 技师缴费（技师 → 平台） ══════════════════════
    /** 技师看自己的缴费单：待缴 / 已提交待确认 / 已确认 / 被驳回 */ async techPayments(customerId) {
        const tech = await this.requireTechByCustomer(customerId);
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, kind, title, amount_aed, due_date, instructions, status, proof_url, note, review_note,
                 submitted_at, confirmed_at, _created_at
          FROM technician_payments WHERE technician_id = ${tech.id}
          ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'submitted' THEN 1 WHEN 'rejected' THEN 2 ELSE 3 END,
                   _created_at DESC`);
        const sum = (s)=>rows.filter((r)=>r.status === s).reduce((n, r)=>n + Number(r.amount_aed || 0), 0);
        return {
            items: rows,
            summary: {
                due: sum('pending'),
                awaitingReview: sum('submitted'),
                rejected: sum('rejected'),
                paidTotal: sum('confirmed')
            }
        };
    }
    /** 技师转账后上传凭证 → 进入后台审核 */ async techSubmitPaymentProof(customerId, paymentId, dto) {
        const tech = await this.requireTechByCustomer(customerId);
        const proofUrl = String(dto?.proofUrl || '').trim();
        if (!proofUrl) throw new _common.BadRequestException('请先上传转账凭证截图');
        const note = String(dto?.note || '').trim().slice(0, 500) || null;
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE technician_payments
          SET proof_url = ${proofUrl}, note = ${note}, status = 'submitted',
              submitted_at = CURRENT_TIMESTAMP, review_note = NULL, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${paymentId} AND technician_id = ${tech.id}
          RETURNING id, status, amount_aed, title`);
        if (rows.length === 0) throw new _common.NotFoundException('缴费单不存在');
        await this.notifyAdmins('技师提交缴费凭证', `${tech.display_name || '技师'} 提交了「${rows[0].title}」的转账凭证，金额 ${rows[0].amount_aed} AED，待确认。`, 'technician', '/admin/technician-payments');
        return rows[0];
    }
    /** 后台：全部缴费单（可按状态筛） */ async adminPayments(status) {
        const base = (0, _drizzleorm.sql)`SELECT p.id, p.technician_id, p.kind, p.title, p.amount_aed, p.due_date, p.instructions,
                            p.status, p.proof_url, p.note, p.review_note, p.submitted_at, p.confirmed_at, p._created_at,
                            t.display_name, t.whatsapp, c.phone AS customer_phone
                     FROM technician_payments p
                     LEFT JOIN technicians t ON t.id = p.technician_id
                     LEFT JOIN customers c ON c.id = t.customer_id
                     ${status ? (0, _drizzleorm.sql)`WHERE p.status = ${status}` : (0, _drizzleorm.sql)``}
                     ORDER BY CASE p.status WHEN 'submitted' THEN 0 WHEN 'pending' THEN 1 WHEN 'rejected' THEN 2 ELSE 3 END,
                              p._created_at DESC`;
        return this.db.execute(base);
    }
    /** 后台开缴费单 */ async adminCreatePayment(dto) {
        const technicianId = String(dto?.technicianId || '').trim();
        if (!technicianId) throw new _common.BadRequestException('请选择技师');
        const title = String(dto?.title || '').trim();
        if (!title) throw new _common.BadRequestException('请填写费用名称');
        const amount = Number(dto?.amountAed);
        if (!Number.isFinite(amount) || amount <= 0) throw new _common.BadRequestException('金额必须大于 0');
        const kind = [
            'deposit',
            'platform_fee',
            'penalty',
            'other'
        ].includes(String(dto?.kind)) ? String(dto.kind) : 'platform_fee';
        const dueDate = dto?.dueDate ? String(dto.dueDate).slice(0, 10) : null;
        const instructions = String(dto?.instructions || '').trim().slice(0, 1000) || null;
        const rows = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO technician_payments (technician_id, kind, title, amount_aed, due_date, instructions, status)
          VALUES (${technicianId}, ${kind}, ${title}, ${amount}, ${dueDate}, ${instructions}, 'pending')
          RETURNING id, title, amount_aed, status`);
        const tech = (await this.db.execute((0, _drizzleorm.sql)`SELECT t.display_name, t.customer_id FROM technicians t WHERE t.id = ${technicianId} LIMIT 1`))[0];
        if (tech?.customer_id) {
            await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
            VALUES ('customer', ${tech.customer_id}, '新的缴费单',
                    ${`「${title}」待缴 ${amount} AED，请在技师后台提交转账凭证。`}, 'payment', '/technician/work')`);
        }
        return rows[0];
    }
    /** 后台确认 / 驳回缴费凭证 */ async adminReviewPayment(paymentId, dto, adminId) {
        const action = String(dto?.action || '').trim();
        if (![
            'confirm',
            'reject'
        ].includes(action)) throw new _common.BadRequestException('action 仅支持 confirm / reject');
        const reviewNote = String(dto?.reviewNote || '').trim().slice(0, 500) || null;
        const status = action === 'confirm' ? 'confirmed' : 'rejected';
        const rows = await this.db.execute((0, _drizzleorm.sql)`UPDATE technician_payments
          SET status = ${status}, review_note = ${reviewNote},
              confirmed_at = CASE WHEN ${status} = 'confirmed' THEN CURRENT_TIMESTAMP ELSE NULL END,
              confirmed_by = ${adminId || null}, _updated_at = CURRENT_TIMESTAMP
          WHERE id = ${paymentId}
          RETURNING id, technician_id, kind, title, amount_aed, status`);
        if (rows.length === 0) throw new _common.NotFoundException('缴费单不存在');
        const p = rows[0];
        // 保证金确认后标记，后续可作为是否允许接单的门槛
        if (p.status === 'confirmed' && p.kind === 'deposit') {
            await this.db.execute((0, _drizzleorm.sql)`UPDATE technicians SET deposit_paid = true WHERE id = ${p.technician_id}`);
        }
        const tech = (await this.db.execute((0, _drizzleorm.sql)`SELECT customer_id FROM technicians WHERE id = ${p.technician_id} LIMIT 1`))[0];
        if (tech?.customer_id) {
            const body = p.status === 'confirmed' ? `「${p.title}」已确认到账，谢谢。` : `「${p.title}」的转账凭证被驳回${reviewNote ? '：' + reviewNote : ''}，请重新提交。`;
            await this.db.execute((0, _drizzleorm.sql)`INSERT INTO notifications (user_type, user_id, title, body, category, link)
            VALUES ('customer', ${tech.customer_id}, '缴费审核结果', ${body}, 'payment', '/technician/work')`);
            await this.pushToUser(tech.customer_id, '缴费审核结果', body);
        }
        return p;
    }
    // ══════════════════════ 技师自助：服务价格 / 评价 / 收入 ══════════════════════
    async techServices(customerId) {
        const tech = await this.requireTechByCustomer(customerId);
        return this.db.execute((0, _drizzleorm.sql)`SELECT id, name_en, name_zh, name_ar, price_aed, duration_minutes, is_active
          FROM technician_services WHERE technician_id = ${tech.id}
          ORDER BY is_active DESC, price_aed ASC`);
    }
    /** 技师改自己的价格 / 上下架菜单（不能改别人的） */ async techUpdateServices(customerId, items) {
        const tech = await this.requireTechByCustomer(customerId);
        if (!Array.isArray(items)) throw new _common.BadRequestException('数据格式错误');
        for (const it of items.slice(0, 40)){
            const id = String(it?.id || '').trim();
            if (!id) continue;
            const price = Number(it?.priceAed);
            const active = it?.isActive !== false;
            if (!Number.isFinite(price) || price < 0) continue;
            const nameEn = String(it?.nameEn || '').trim().slice(0, 80);
            const nameZh = String(it?.nameZh || '').trim().slice(0, 80);
            const nameAr = String(it?.nameAr || '').trim().slice(0, 80);
            await this.db.execute((0, _drizzleorm.sql)`UPDATE technician_services SET price_aed = ${price}, is_active = ${active},
              name_en = COALESCE(NULLIF(${nameEn}, ''), name_en),
              name_zh = COALESCE(NULLIF(${nameZh}, ''), name_zh),
              name_ar = COALESCE(NULLIF(${nameAr}, ''), name_ar)
            WHERE id = ${id} AND technician_id = ${tech.id}`);
        }
        return {
            ok: true
        };
    }
    async techReviews(customerId) {
        const tech = await this.requireTechByCustomer(customerId);
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT id, rating, comment, customer_name, _created_at
          FROM technician_reviews WHERE technician_id = ${tech.id}
          ORDER BY _created_at DESC LIMIT 50`);
        const avg = rows.length === 0 ? 0 : Math.round(rows.reduce((n, r)=>n + Number(r.rating || 0), 0) / rows.length * 10) / 10;
        return {
            items: rows,
            average: avg,
            count: rows.length
        };
    }
    /** 近 30 天收入明细（已完成订单 + 平台提成 + 应收） */ async techEarnings(customerId) {
        const tech = await this.requireTechByCustomer(customerId);
        const rate = Number(tech.commission_rate ?? 0.6);
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT b.id, b.status, b.scheduled_at, b.total_aed, b.payment_method, b.service_name, b.customer_name
          FROM bookings b
          WHERE b.technician_id = ${tech.id}
            AND b.status IN ('completed', 'confirmed', 'in_progress')
            AND b.scheduled_at >= CURRENT_DATE - INTERVAL '30 days'
          ORDER BY b.scheduled_at DESC LIMIT 100`);
        const completed = rows.filter((r)=>r.status === 'completed');
        const gross = completed.reduce((n, r)=>n + Number(r.total_aed || 0), 0);
        return {
            commissionRate: rate,
            gross30d: Math.round(gross * 100) / 100,
            net30d: Math.round(gross * (1 - rate) * 100) / 100,
            platform30d: Math.round(gross * rate * 100) / 100,
            completedCount: completed.length,
            items: rows
        };
    }
    constructor(db){
        this.db = db;
    }
};
ServiceCenterService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], ServiceCenterService);

//# sourceMappingURL=service-center.service.js.map