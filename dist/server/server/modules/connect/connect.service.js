"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get CONNECT_COMMUNITIES () {
        return CONNECT_COMMUNITIES;
    },
    get CONNECT_COUNTRIES () {
        return CONNECT_COUNTRIES;
    },
    get ConnectService () {
        return ConnectService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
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
const CONNECT_COUNTRIES = [
    {
        code: 'CN',
        name: '中国',
        en: 'China',
        region: '亚洲'
    },
    {
        code: 'US',
        name: '美国',
        en: 'United States',
        region: '北美'
    },
    {
        code: 'AE',
        name: '阿联酋',
        en: 'UAE',
        region: '中东'
    },
    {
        code: 'SA',
        name: '沙特',
        en: 'Saudi Arabia',
        region: '中东'
    },
    {
        code: 'OM',
        name: '阿曼',
        en: 'Oman',
        region: '中东'
    },
    {
        code: 'QA',
        name: '卡塔尔',
        en: 'Qatar',
        region: '中东'
    },
    {
        code: 'KW',
        name: '科威特',
        en: 'Kuwait',
        region: '中东'
    },
    {
        code: 'BH',
        name: '巴林',
        en: 'Bahrain',
        region: '中东'
    },
    {
        code: 'GB',
        name: '英国',
        en: 'United Kingdom',
        region: '欧洲'
    },
    {
        code: 'CA',
        name: '加拿大',
        en: 'Canada',
        region: '北美'
    },
    {
        code: 'AU',
        name: '澳大利亚',
        en: 'Australia',
        region: '大洋洲'
    },
    {
        code: 'DE',
        name: '德国',
        en: 'Germany',
        region: '欧洲'
    },
    {
        code: 'FR',
        name: '法国',
        en: 'France',
        region: '欧洲'
    },
    {
        code: 'NL',
        name: '荷兰',
        en: 'Netherlands',
        region: '欧洲'
    },
    {
        code: 'ES',
        name: '西班牙',
        en: 'Spain',
        region: '欧洲'
    },
    {
        code: 'IT',
        name: '意大利',
        en: 'Italy',
        region: '欧洲'
    },
    {
        code: 'RU',
        name: '俄罗斯',
        en: 'Russia',
        region: '欧洲'
    },
    {
        code: 'JP',
        name: '日本',
        en: 'Japan',
        region: '亚洲'
    },
    {
        code: 'KR',
        name: '韩国',
        en: 'South Korea',
        region: '亚洲'
    },
    {
        code: 'SG',
        name: '新加坡',
        en: 'Singapore',
        region: '亚洲'
    },
    {
        code: 'MY',
        name: '马来西亚',
        en: 'Malaysia',
        region: '亚洲'
    },
    {
        code: 'TH',
        name: '泰国',
        en: 'Thailand',
        region: '亚洲'
    },
    {
        code: 'VN',
        name: '越南',
        en: 'Vietnam',
        region: '亚洲'
    },
    {
        code: 'PH',
        name: '菲律宾',
        en: 'Philippines',
        region: '亚洲'
    },
    {
        code: 'ID',
        name: '印尼',
        en: 'Indonesia',
        region: '亚洲'
    },
    {
        code: 'IN',
        name: '印度',
        en: 'India',
        region: '亚洲'
    },
    {
        code: 'PK',
        name: '巴基斯坦',
        en: 'Pakistan',
        region: '亚洲'
    },
    {
        code: 'BD',
        name: '孟加拉',
        en: 'Bangladesh',
        region: '亚洲'
    },
    {
        code: 'NP',
        name: '尼泊尔',
        en: 'Nepal',
        region: '亚洲'
    },
    {
        code: 'LK',
        name: '斯里兰卡',
        en: 'Sri Lanka',
        region: '亚洲'
    },
    {
        code: 'TR',
        name: '土耳其',
        en: 'Turkey',
        region: '中东'
    },
    {
        code: 'EG',
        name: '埃及',
        en: 'Egypt',
        region: '非洲'
    },
    {
        code: 'MA',
        name: '摩洛哥',
        en: 'Morocco',
        region: '非洲'
    },
    {
        code: 'NG',
        name: '尼日利亚',
        en: 'Nigeria',
        region: '非洲'
    },
    {
        code: 'KE',
        name: '肯尼亚',
        en: 'Kenya',
        region: '非洲'
    },
    {
        code: 'ZA',
        name: '南非',
        en: 'South Africa',
        region: '非洲'
    },
    {
        code: 'BR',
        name: '巴西',
        en: 'Brazil',
        region: '南美'
    },
    {
        code: 'MX',
        name: '墨西哥',
        en: 'Mexico',
        region: '北美'
    },
    {
        code: 'AR',
        name: '阿根廷',
        en: 'Argentina',
        region: '南美'
    },
    {
        code: 'CL',
        name: '智利',
        en: 'Chile',
        region: '南美'
    }
];
const CONNECT_COMMUNITIES = [
    {
        code: 'normal',
        name: '正常交友',
        en: 'Open dating',
        adult: false
    },
    {
        code: 'kink',
        name: '字母圈',
        en: 'Kink-friendly',
        adult: true
    }
];
const FREE_DAILY_MESSAGES = 3;
const COUNTRY_MAP = new Map(CONNECT_COUNTRIES.map((c)=>[
        c.code,
        c
    ]));
let ConnectService = class ConnectService {
    // ── SSO：主站一键无感进入 ─────────────────────────────────────────────
    async createSsoToken(customerId) {
        const token = _crypto.randomBytes(32).toString('hex');
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_sso_tokens (token, customer_id, expires_at)
      VALUES (${token}, ${customerId}, now() + interval '3 minutes')
    `);
        const base = (process.env.CONNECT_PUBLIC_URL || 'https://c.sonikaco.com').replace(/\/$/, '');
        return {
            token,
            url: `${base}/?sso=${token}`
        };
    }
    async exchangeSsoToken(token) {
        if (!token || token.length < 20) {
            throw new _common.BadRequestException('跳转凭证无效');
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      UPDATE connect_sso_tokens
      SET used_at = now()
      WHERE token = ${token} AND used_at IS NULL AND expires_at > now()
      RETURNING customer_id
    `);
        const row = rows[0];
        if (!row?.customer_id) {
            throw new _common.BadRequestException('跳转凭证已失效，请从主站重新进入');
        }
        return row.customer_id;
    }
    // ── 初始化：国家、分区、我的资料、房间、额度 ─────────────────────────
    async bootstrap(customerId) {
        const profile = await this.getProfile(customerId);
        const isMember = await this.isMember(customerId);
        const used = profile ? await this.quotaUsed(profile.id) : 0;
        const rooms = profile ? await this.listRooms(profile.countryCode, profile.community) : [];
        return {
            countries: CONNECT_COUNTRIES,
            communities: CONNECT_COMMUNITIES,
            profile,
            isMember,
            freeDailyMessages: FREE_DAILY_MESSAGES,
            freeLeft: isMember ? null : Math.max(0, FREE_DAILY_MESSAGES - used),
            rooms,
            publicUrl: process.env.CONNECT_PUBLIC_URL || 'https://c.sonikaco.com'
        };
    }
    async getProfile(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, customer_id, alias, avatar_seed, country_code, community, gender,
             birth_year, bio, is_ai, status, last_seen_at
      FROM connect_profiles WHERE customer_id = ${customerId} LIMIT 1
    `);
        const row = rows[0];
        if (!row) return null;
        const country = COUNTRY_MAP.get(row.country_code);
        const community = CONNECT_COMMUNITIES.find((c)=>c.code === row.community);
        return {
            id: row.id,
            alias: row.alias,
            avatarSeed: row.avatar_seed,
            countryCode: row.country_code,
            countryName: country?.name ?? row.country_code,
            community: row.community,
            communityName: community?.name ?? row.community,
            gender: row.gender,
            birthYear: row.birth_year,
            age: row.birth_year ? new Date().getFullYear() - row.birth_year : null,
            bio: row.bio,
            isAi: row.is_ai,
            status: row.status,
            lastSeenAt: row.last_seen_at ? new Date(row.last_seen_at).toISOString() : null
        };
    }
    async upsertProfile(customerId, input) {
        const alias = (input.alias || '').trim();
        const bio = (input.bio || '').trim();
        const country = COUNTRY_MAP.get(input.countryCode);
        const community = CONNECT_COMMUNITIES.find((c)=>c.code === input.community);
        if (alias.length < 2 || alias.length > 20) {
            throw new _common.BadRequestException('昵称需要 2–20 个字符');
        }
        if (!country) throw new _common.BadRequestException('请选择有效国家');
        if (!community) throw new _common.BadRequestException('请选择有效分区');
        if (!input.adultConfirmed) throw new _common.BadRequestException('必须确认已满 18 岁');
        if (![
            'female',
            'male',
            'other',
            'secret'
        ].includes(input.gender)) {
            throw new _common.BadRequestException('请选择性别');
        }
        const currentYear = new Date().getFullYear();
        if (!Number.isInteger(input.birthYear) || input.birthYear < 1900 || input.birthYear > currentYear - 18) {
            throw new _common.BadRequestException('未满 18 岁不能使用交友社区');
        }
        if (community.adult && !input.adultConfirmed) {
            throw new _common.BadRequestException('该分区仅对 18 岁以上用户开放');
        }
        this.assertNoContact(alias, '昵称');
        if (bio) {
            if (bio.length > 200) throw new _common.BadRequestException('简介最多 200 字');
            this.assertNoContact(bio, '简介');
        }
        const existing = await this.getProfile(customerId);
        const avatarSeed = existing?.avatarSeed || _crypto.randomBytes(4).toString('hex');
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_profiles
        (customer_id, alias, avatar_seed, country_code, community, gender, birth_year, bio, adult_confirmed, status, last_seen_at)
      VALUES
        (${customerId}, ${alias}, ${avatarSeed}, ${input.countryCode}, ${input.community},
         ${input.gender}, ${input.birthYear}, ${bio}, true, 'active', now())
      ON CONFLICT (customer_id) DO UPDATE SET
        alias = EXCLUDED.alias,
        country_code = EXCLUDED.country_code,
        community = EXCLUDED.community,
        gender = EXCLUDED.gender,
        birth_year = EXCLUDED.birth_year,
        bio = EXCLUDED.bio,
        adult_confirmed = true,
        updated_at = now()
      RETURNING id
    `);
        const profileId = rows[0]?.id;
        await this.ensureRoom(input.countryCode, input.community);
        if (!existing) {
            await this.greetNewProfile(profileId, input.community);
        }
        return this.bootstrap(customerId);
    }
    /** 官方 AI 迎宾：明确标注 AI，不伪装真人，不消耗用户额度 */ async greetNewProfile(profileId, community) {
        const aiRows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id FROM connect_profiles WHERE is_ai = true AND status = 'active' LIMIT 1
    `);
        const aiId = aiRows[0]?.id;
        if (!aiId) return;
        const [a, b] = [
            profileId,
            aiId
        ].sort();
        const threadRows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_threads (profile_a, profile_b, last_message_at)
      VALUES (${a}, ${b}, now())
      ON CONFLICT (profile_a, profile_b) DO UPDATE SET last_message_at = now()
      RETURNING id
    `);
        const threadId = threadRows[0]?.id;
        if (!threadId) return;
        const text = community === 'kink' ? '嗨，我是 Lumi，平台的 AI 迎宾助手（不是真人）。这里是 18+ 字母圈兴趣区：只做彼此尊重的交友，不交易、不露骨、不发联系方式。非会员每天 3 句话，先看看同好们在聊什么吧。' : '嗨，我是 Lumi，平台的 AI 迎宾助手（不是真人）。先选一个国家广场，和大家打个招呼吧。非会员每天 3 句话，聊天里不能发号码、微信或链接。';
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_messages (thread_id, sender_id, body, kind)
      VALUES (${threadId}, ${aiId}, ${text}, 'ai')
    `);
    }
    // ── 国家广场 ─────────────────────────────────────────────────────────
    async ensureRoom(countryCode, community) {
        const country = COUNTRY_MAP.get(countryCode);
        const meta = CONNECT_COMMUNITIES.find((c)=>c.code === community);
        if (!country || !meta) throw new _common.BadRequestException('国家或分区无效');
        const name = `${country.name} · ${meta.name}`;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_rooms (country_code, community, name)
      VALUES (${countryCode}, ${community}, ${name})
      ON CONFLICT (country_code, community) DO UPDATE SET name = EXCLUDED.name
      RETURNING id, country_code, community, name
    `);
        return rows[0];
    }
    async listRooms(countryCode, community) {
        if (countryCode && community) await this.ensureRoom(countryCode, community);
        const countryFilter = countryCode || null;
        const communityFilter = community || null;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT r.id, r.country_code, r.community, r.name,
             (SELECT count(*)::int FROM connect_profiles p
              WHERE p.country_code = r.country_code AND p.community = r.community
                AND p.status = 'active' AND p.is_ai = false
                AND p.last_seen_at > now() - interval '15 minutes') AS online,
             (SELECT count(*)::int FROM connect_messages m WHERE m.room_id = r.id) AS messages
      FROM connect_rooms r
      WHERE r.is_active = true
        AND (${countryFilter}::text IS NULL OR r.country_code = ${countryFilter})
        AND (${communityFilter}::text IS NULL OR r.community = ${communityFilter})
      ORDER BY r.country_code, r.community
    `);
        return rows.map((r)=>({
                id: r.id,
                countryCode: r.country_code,
                countryName: COUNTRY_MAP.get(r.country_code)?.name ?? r.country_code,
                community: r.community,
                communityName: CONNECT_COMMUNITIES.find((c)=>c.code === r.community)?.name ?? r.community,
                name: r.name,
                online: Number(r.online || 0),
                messages: Number(r.messages || 0)
            }));
    }
    async roomMessages(customerId, roomId, after) {
        const profile = await this.requireProfile(customerId);
        await this.touch(profile.id);
        const afterFilter = after ? (0, _drizzleorm.sql)`AND m.created_at > ${after}` : (0, _drizzleorm.sql)``;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM (
        SELECT m.id, m.body, m.kind, m.created_at, p.id AS sender_id,
               p.alias, p.avatar_seed, p.is_ai
        FROM connect_messages m
        JOIN connect_profiles p ON p.id = m.sender_id
        WHERE m.room_id = ${roomId} ${afterFilter}
        ORDER BY m.created_at DESC
        LIMIT 80
      ) x ORDER BY x.created_at ASC
    `);
        return rows.map((m)=>({
                id: m.id,
                body: m.body,
                kind: m.kind,
                createdAt: new Date(m.created_at).toISOString(),
                sender: {
                    id: m.sender_id,
                    alias: m.alias,
                    avatarSeed: m.avatar_seed,
                    isAi: m.is_ai,
                    isMe: m.sender_id === profile.id
                }
            }));
    }
    async sendRoomMessage(customerId, roomId, body) {
        const profile = await this.requireProfile(customerId);
        const clean = await this.prepareMessage(customerId, profile.id, body);
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_messages (room_id, sender_id, body, kind)
      VALUES (${roomId}, ${profile.id}, ${clean}, 'text')
      RETURNING id, created_at
    `);
        return {
            id: rows[0]?.id,
            createdAt: rows[0]?.created_at
        };
    }
    // ── 私聊 ─────────────────────────────────────────────────────────────
    async listPeople(customerId) {
        const profile = await this.requireProfile(customerId);
        await this.touch(profile.id);
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, alias, avatar_seed, country_code, community, gender, birth_year, bio,
             last_seen_at
      FROM connect_profiles
      WHERE status = 'active' AND is_ai = false AND id <> ${profile.id}
        AND country_code = ${profile.country_code} AND community = ${profile.community}
      ORDER BY last_seen_at DESC NULLS LAST
      LIMIT 36
    `);
        return rows.map((p)=>({
                id: p.id,
                alias: p.alias,
                avatarSeed: p.avatar_seed,
                countryCode: p.country_code,
                community: p.community,
                gender: p.gender,
                age: p.birth_year ? new Date().getFullYear() - p.birth_year : null,
                bio: p.bio,
                online: p.last_seen_at ? Date.now() - new Date(p.last_seen_at).getTime() < 15 * 60_000 : false
            }));
    }
    async openThread(customerId, targetProfileId) {
        const me = await this.requireProfile(customerId);
        if (targetProfileId === me.id) throw new _common.BadRequestException('不能和自己聊天');
        const targetRows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id FROM connect_profiles WHERE id = ${targetProfileId} AND status = 'active' LIMIT 1
    `);
        if (!targetRows[0]) throw new _common.NotFoundException('对方不存在');
        const [a, b] = [
            me.id,
            targetProfileId
        ].sort();
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_threads (profile_a, profile_b, last_message_at)
      VALUES (${a}, ${b}, NULL)
      ON CONFLICT (profile_a, profile_b) DO UPDATE SET profile_a = EXCLUDED.profile_a
      RETURNING id
    `);
        return {
            id: rows[0]?.id
        };
    }
    async listThreads(customerId) {
        const me = await this.requireProfile(customerId);
        await this.touch(me.id);
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT t.id, t.last_message_at,
             CASE WHEN t.profile_a = ${me.id} THEN t.profile_b ELSE t.profile_a END AS other_id,
             p.alias AS other_alias, p.avatar_seed AS other_avatar, p.is_ai AS other_is_ai,
             (SELECT m.body FROM connect_messages m WHERE m.thread_id = t.id
              ORDER BY m.created_at DESC LIMIT 1) AS last_body
      FROM connect_threads t
      JOIN connect_profiles p
        ON p.id = CASE WHEN t.profile_a = ${me.id} THEN t.profile_b ELSE t.profile_a END
      WHERE t.profile_a = ${me.id} OR t.profile_b = ${me.id}
      ORDER BY t.last_message_at DESC NULLS LAST
      LIMIT 50
    `);
        return rows.map((t)=>({
                id: t.id,
                otherId: t.other_id,
                otherAlias: t.other_alias,
                otherAvatar: t.other_avatar,
                otherIsAi: t.other_is_ai,
                lastBody: t.last_body ?? '',
                lastAt: t.last_message_at ? new Date(t.last_message_at).toISOString() : null
            }));
    }
    async threadMessages(customerId, threadId) {
        const me = await this.requireProfile(customerId);
        await this.assertThreadMember(threadId, me.id);
        await this.touch(me.id);
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT m.id, m.body, m.kind, m.created_at, p.id AS sender_id,
             p.alias, p.avatar_seed, p.is_ai
      FROM connect_messages m
      JOIN connect_profiles p ON p.id = m.sender_id
      WHERE m.thread_id = ${threadId}
      ORDER BY m.created_at ASC
      LIMIT 200
    `);
        return rows.map((m)=>({
                id: m.id,
                body: m.body,
                kind: m.kind,
                createdAt: new Date(m.created_at).toISOString(),
                sender: {
                    id: m.sender_id,
                    alias: m.alias,
                    avatarSeed: m.avatar_seed,
                    isAi: m.is_ai,
                    isMe: m.sender_id === me.id
                }
            }));
    }
    async sendThreadMessage(customerId, threadId, body) {
        const me = await this.requireProfile(customerId);
        await this.assertThreadMember(threadId, me.id);
        const clean = await this.prepareMessage(customerId, me.id, body);
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_messages (thread_id, sender_id, body, kind)
      VALUES (${threadId}, ${me.id}, ${clean}, 'text')
      RETURNING id, created_at
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE connect_threads SET last_message_at = now() WHERE id = ${threadId}
    `);
        return {
            id: rows[0]?.id,
            createdAt: rows[0]?.created_at
        };
    }
    async assertThreadMember(threadId, profileId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id FROM connect_threads
      WHERE id = ${threadId} AND (profile_a = ${profileId} OR profile_b = ${profileId})
      LIMIT 1
    `);
        if (!rows[0]) throw new _common.NotFoundException('会话不存在');
    }
    // ── 举报 / 管理 ──────────────────────────────────────────────────────
    async report(customerId, input) {
        const me = await this.requireProfile(customerId);
        const reason = (input.reason || '').trim();
        if (reason.length < 2 || reason.length > 300) {
            throw new _common.BadRequestException('请填写 2–300 字的举报原因');
        }
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_reports (reporter_id, target_profile_id, message_id, reason)
      VALUES (${me.id}, ${input.targetProfileId}, ${input.messageId || null}, ${reason})
    `);
        return {
            ok: true
        };
    }
    async adminReports() {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT r.id, r.reason, r.status, r.created_at,
             rp.alias AS reporter_alias, tp.alias AS target_alias, tp.is_ai AS target_is_ai,
             r.message_id
      FROM connect_reports r
      JOIN connect_profiles rp ON rp.id = r.reporter_id
      JOIN connect_profiles tp ON tp.id = r.target_profile_id
      ORDER BY r.created_at DESC
      LIMIT 200
    `);
        return rows.map((r)=>({
                id: r.id,
                reason: r.reason,
                status: r.status,
                createdAt: new Date(r.created_at).toISOString(),
                reporterAlias: r.reporter_alias,
                targetAlias: r.target_alias,
                targetIsAi: r.target_is_ai,
                messageId: r.message_id
            }));
    }
    async adminStats() {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT
        (SELECT count(*)::int FROM connect_profiles WHERE is_ai = false) AS profiles,
        (SELECT count(*)::int FROM connect_messages) AS messages,
        (SELECT count(*)::int FROM connect_reports WHERE status = 'open') AS open_reports
    `);
        const r = rows[0] || {};
        return {
            profiles: Number(r.profiles || 0),
            messages: Number(r.messages || 0),
            openReports: Number(r.open_reports || 0)
        };
    }
    async adminSetMembership(customerId, days) {
        if (!Number.isInteger(days) || days < 1 || days > 3650) {
            throw new _common.BadRequestException('天数需在 1–3650 之间');
        }
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO connect_memberships (customer_id, active_until, source)
      VALUES (${customerId}, now() + make_interval(days => ${days}), 'admin')
      ON CONFLICT (customer_id) DO UPDATE SET
        active_until = GREATEST(connect_memberships.active_until, now()) + make_interval(days => ${days}),
        source = 'admin',
        updated_at = now()
    `);
        return {
            ok: true
        };
    }
    // ── 公共校验 ─────────────────────────────────────────────────────────
    async requireProfile(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, alias, country_code, community, status
      FROM connect_profiles WHERE customer_id = ${customerId} LIMIT 1
    `);
        const row = rows[0];
        if (!row) throw new _common.BadRequestException('请先完善交友资料');
        if (row.status !== 'active') throw new _common.ForbiddenException('账号已被限制使用交友社区');
        return row;
    }
    async touch(profileId) {
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE connect_profiles SET last_seen_at = now() WHERE id = ${profileId}
    `);
    }
    async quotaUsed(profileId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT used FROM connect_quotas WHERE profile_id = ${profileId} AND quota_date = CURRENT_DATE
    `);
        return Number(rows[0]?.used || 0);
    }
    async isMember(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT (
        EXISTS(SELECT 1 FROM connect_memberships
               WHERE customer_id = ${customerId} AND active_until > now())
        OR EXISTS(SELECT 1 FROM customers c
                  JOIN member_levels l ON l.id = c.member_level_id
                  WHERE c.id = ${customerId}
                    AND c.total_spent_aed > 0
                    AND l.min_spend_aed > 0)
      ) AS member
    `);
        return Boolean(rows[0]?.member);
    }
    /** 校验并返回可入库的正文；非会员每天 3 句，所有人禁止发联系方式 */ async prepareMessage(customerId, profileId, body) {
        const text = (body || '').trim();
        if (!text) throw new _common.BadRequestException('说点什么吧');
        if (text.length > 500) throw new _common.BadRequestException('单条消息最多 500 字');
        this.assertNoContact(text, '消息');
        const member = await this.isMember(customerId);
        if (!member) {
            const used = await this.quotaUsed(profileId);
            if (used >= FREE_DAILY_MESSAGES) {
                throw new _common.ForbiddenException('今日免费 3 句话已用完，升级会员可继续聊天');
            }
            await this.db.execute((0, _drizzleorm.sql)`
        INSERT INTO connect_quotas (profile_id, quota_date, used)
        VALUES (${profileId}, CURRENT_DATE, 1)
        ON CONFLICT (profile_id, quota_date) DO UPDATE SET used = connect_quotas.used + 1
      `);
        }
        return text;
    }
    /** 联系方式 / 外部链接拦截：手机号、邮箱、社交账号、URL 一律不允许出现在聊天里 */ assertNoContact(raw, field) {
        const text = raw.normalize('NFKC').toLowerCase().replace(/[零〇]/g, '0').replace(/[一幺]/g, '1').replace(/二/g, '2').replace(/三/g, '3').replace(/四/g, '4').replace(/五/g, '5').replace(/六/g, '6').replace(/七/g, '7').replace(/八/g, '8').replace(/九/g, '9');
        const keyword = /(微信|威信|薇信|weixin|wechat|vx|v信|扣扣|qq|telegram|电报|tg|whatsapp|wa\.me|line|kakao|instagram|ins\b|snapchat|skype|手机号|手机|电话|号码|联系方式|加我|私聊|约炮|包夜|付费|转账|定金|usdt|比特币)/i;
        const email = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
        const url = /(https?:\/\/|www\.|t\.me\/|wa\.me\/|[a-z0-9-]+\.(com|net|org|cn|me|app|io|co|xyz|top|vip)\b)/i;
        const digits = text.replace(/[^0-9]/g, '');
        const longDigits = /(?:\+?\d[\s\-().]*){7,}/.test(text) || digits.length >= 7;
        if (keyword.test(text) || email.test(text) || url.test(text) || longDigits) {
            throw new _common.BadRequestException(`${field}里不能出现电话号码、微信、邮箱、社交账号或外部链接`);
        }
    }
    constructor(db){
        this.db = db;
    }
};
ConnectService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], ConnectService);

//# sourceMappingURL=connect.service.js.map