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
const _bcryptjs = /*#__PURE__*/ _interop_require_wildcard(require("bcryptjs"));
const _databasemodule = require("../../database/database.module");
const _authservice = require("../auth/auth.service");
const _auraconstants = require("./aura.constants");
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
const PAY_WORKER_URL = (process.env.PAY_WORKER_URL || 'https://pay.sonikaco.com').replace(/\/+$/, '');
const AURA_PUBLIC_URL = (process.env.AURA_PUBLIC_URL || 'https://c.sonikaco.com').replace(/\/+$/, '');
function textArray(values) {
    const list = (Array.isArray(values) ? values : []).map((v)=>String(v ?? '')).filter((v)=>v.length > 0);
    if (list.length === 0) return (0, _drizzleorm.sql)`ARRAY[]::text[]`;
    return (0, _drizzleorm.sql)`ARRAY[${_drizzleorm.sql.join(list.map((v)=>(0, _drizzleorm.sql)`${v}`), (0, _drizzleorm.sql)`, `)}]::text[]`;
}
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
        circle: row.circle || 'both',
        intent: row.intent || 'friends',
        contactType: row.contact_type || 'wechat',
        contactValue: row.contact_value || '',
        lastSeenAt: row.last_seen_at || null,
        verified: !!row.verified,
        vip: !!row.vip,
        online: !!row.online,
        matchScore: row.match_score || 90,
        newestOrder: row.newest_order || 0,
        isDemo: !!row.is_demo,
        status: row.status || 'active'
    };
}
let AuraService = class AuraService {
    async bootstrap(customerId) {
        const own = await this.findProfileByCustomer(customerId);
        if (own?.status === 'banned') throw new _common.ForbiddenException('该账号已被封禁，请联系客服');
        const [customer, membership, savedRows, blockedRows, threadRows, social] = await Promise.all([
            this.authService.getCustomerById(customerId),
            this.getMembership(customerId),
            this.db.execute((0, _drizzleorm.sql)`SELECT p.code AS profile_id FROM aura_saves s JOIN aura_profiles p ON p.id = s.profile_id WHERE s.customer_id = ${customerId}`),
            this.db.execute((0, _drizzleorm.sql)`SELECT p.code AS profile_id FROM aura_blocks b JOIN aura_profiles p ON p.id = b.profile_id WHERE b.customer_id = ${customerId}`),
            this.db.execute((0, _drizzleorm.sql)`SELECT COUNT(*)::int AS count FROM aura_threads WHERE customer_id = ${customerId}`),
            this.socialState(customerId)
        ]);
        return {
            customer,
            membership,
            ...social,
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
    async findProfileByCustomer(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_profiles
      WHERE customer_id = ${customerId} AND status IN ('active', 'hidden', 'banned')
      LIMIT 1
    `);
        return (rows || [])[0] || null;
    }
    async requireOwnProfile(customerId) {
        const profile = await this.findProfileByCustomer(customerId);
        if (!profile) throw new _common.BadRequestException('请先创建会员资料');
        if (profile.status === 'banned') throw new _common.ForbiddenException('该账号已被封禁，请联系客服');
        return profile;
    }
    async registerAccount(input) {
        const account = String(input.account || '').trim();
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account);
        if (!account || !input.password || !input.name) {
            throw new _common.BadRequestException('昵称、登录账号和密码不能为空');
        }
        if (Number(input.age) < 18) throw new _common.BadRequestException('仅限 18 岁以上用户');
        const auth = await this.authService.register({
            email: isEmail ? account : undefined,
            phone: isEmail ? undefined : account,
            password: input.password,
            fullName: input.name
        });
        const profile = await this.upsertOwnProfile(auth.customer.id, input);
        const membership = await this.getMembership(auth.customer.id);
        return {
            ...auth,
            profile: mapProfile(profile),
            membership
        };
    }
    async upsertOwnProfile(customerId, input) {
        const existing = await this.findProfileByCustomer(customerId);
        const code = existing?.code || `AURA-U-${customerId.replace(/-/g, '').slice(0, 10).toUpperCase()}`;
        const photos = Array.isArray(input.photos) ? input.photos.filter((x)=>typeof x === 'string' && x.trim()).slice(0, 6) : existing?.photos || [];
        const circle = [
            'vanilla',
            'kink',
            'both'
        ].includes(input.circle) ? input.circle : 'both';
        const role = String(input.role || 'classic');
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_profiles
        (customer_id, code, name_en, name_zh, age, gender, country, country_code,
         city, flag, role_en, role_zh, photos, dynamic_key, circle, intent,
         contact_type, contact_value, verified, vip, online, is_demo, status)
      VALUES
        (${customerId}, ${code}, ${input.name}, ${input.name}, ${Number(input.age) || 0},
         ${input.gender || 'female'}, ${input.country || ''}, ${input.country || ''},
         ${input.city || ''}, '', ${role}, ${role}, ${textArray(photos)}, ${circle}, 'friends',
         'friends', ${input.contactType || 'wechat'}, ${input.contactValue || ''},
         false, false, true, false, 'active')
      ON CONFLICT (customer_id) WHERE customer_id IS NOT NULL DO UPDATE SET
        name_en = EXCLUDED.name_en,
        name_zh = EXCLUDED.name_zh,
        age = EXCLUDED.age,
        gender = EXCLUDED.gender,
        country = EXCLUDED.country,
        country_code = EXCLUDED.country_code,
        city = EXCLUDED.city,
        role_en = EXCLUDED.role_en,
        role_zh = EXCLUDED.role_zh,
        photos = EXCLUDED.photos,
        circle = EXCLUDED.circle,
        contact_type = EXCLUDED.contact_type,
        contact_value = EXCLUDED.contact_value,
        online = true,
        status = 'active',
        updated_at = now()
      RETURNING *
    `);
        return rows[0];
    }
    async updateOwnProfile(customerId, patch) {
        const current = await this.requireOwnProfile(customerId);
        const read = (key, fallback)=>patch[key] !== undefined ? patch[key] : fallback;
        const name = String(read('name', current.name_en) || '').trim();
        const age = Number(read('age', current.age));
        if (!name) throw new _common.BadRequestException('昵称不能为空');
        if (age < 18) throw new _common.BadRequestException('仅限 18 岁以上用户');
        const photos = Array.isArray(patch.photos) ? patch.photos.filter((x)=>typeof x === 'string').slice(0, 6) : current.photos || [];
        const circle = [
            'vanilla',
            'kink',
            'both'
        ].includes(patch.circle) ? patch.circle : current.circle || 'both';
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_profiles SET
        name_en = ${name},
        name_zh = ${name},
        age = ${age},
        gender = ${String(read('gender', current.gender))},
        country = ${String(read('country', current.country))},
        country_code = ${String(read('country', current.country_code))},
        city = ${String(read('city', current.city))},
        role_en = ${String(read('role', current.role_en))},
        role_zh = ${String(read('role', current.role_zh))},
        contact_type = ${String(read('contactType', current.contact_type))},
        contact_value = ${String(read('contactValue', current.contact_value))},
        circle = ${circle},
        bio_en = ${String(read('bio', current.bio_en))},
        bio_zh = ${String(read('bio', current.bio_zh))},
        photos = ${textArray(photos)},
        updated_at = now()
      WHERE id = ${current.id}
    `);
        const fresh = await this.findProfileByCustomer(customerId);
        return mapProfile(fresh);
    }
    async socialState(customerId) {
        const [ownProfile, likes, passes, matches, friends, requests, signups, helped, posts, aidRequests] = await Promise.all([
            this.findProfileByCustomer(customerId),
            this.db.execute((0, _drizzleorm.sql)`
          SELECT p.code AS profile_id, l.kind
          FROM aura_likes l JOIN aura_profiles p ON p.id = l.profile_id
          WHERE l.customer_id = ${customerId}
        `),
            this.db.execute((0, _drizzleorm.sql)`
          SELECT p.code AS profile_id
          FROM aura_passes x JOIN aura_profiles p ON p.id = x.profile_id
          WHERE x.customer_id = ${customerId}
        `),
            this.db.execute((0, _drizzleorm.sql)`
          SELECT p.code AS profile_id
          FROM aura_matches m
          JOIN aura_profiles p ON p.id = CASE WHEN m.user_a = ${customerId} THEN m.profile_b ELSE m.profile_a END
          WHERE m.user_a = ${customerId} OR m.user_b = ${customerId}
        `),
            this.db.execute((0, _drizzleorm.sql)`
          SELECT p.code AS profile_id
          FROM aura_friends f
          JOIN aura_profiles p ON p.id = CASE WHEN f.user_a = ${customerId} THEN f.profile_b ELSE f.profile_a END
          WHERE f.user_a = ${customerId} OR f.user_b = ${customerId}
        `),
            this.db.execute((0, _drizzleorm.sql)`
          SELECT r.id, r.from_customer, r.note, r.status, r.created_at,
                 pf.code AS from_code, pt.code AS to_code
          FROM aura_friend_requests r
          JOIN aura_profiles pf ON pf.id = r.from_profile
          JOIN aura_profiles pt ON pt.id = r.to_profile
          WHERE (r.from_customer = ${customerId} OR r.to_customer = ${customerId})
            AND r.status = 'pending'
          ORDER BY r.created_at DESC
        `),
            this.db.execute((0, _drizzleorm.sql)`SELECT event_id FROM aura_event_signups WHERE customer_id = ${customerId}`),
            this.db.execute((0, _drizzleorm.sql)`SELECT request_id FROM aura_aid_helpers WHERE customer_id = ${customerId}`),
            this.postsFor(customerId),
            this.listAidRequests(customerId)
        ]);
        const likedRows = likes;
        const requestRows = requests;
        const likesMeRows = ownProfile ? await this.db.execute((0, _drizzleorm.sql)`
          SELECT DISTINCT p.code AS profile_id
          FROM aura_likes l JOIN aura_profiles p ON p.customer_id = l.customer_id
          WHERE l.profile_id = ${ownProfile.id} AND l.customer_id <> ${customerId}
        `) : [];
        return {
            profile: ownProfile ? mapProfile(ownProfile) : null,
            likes: likedRows.filter((r)=>r.kind === 'like' || r.kind === 'super').map((r)=>r.profile_id),
            superLikes: likedRows.filter((r)=>r.kind === 'super').map((r)=>r.profile_id),
            likesMe: likesMeRows.map((r)=>r.profile_id),
            passed: passes.map((r)=>r.profile_id),
            matches: matches.map((r)=>r.profile_id),
            friends: friends.map((r)=>r.profile_id),
            requests: requestRows.map((r)=>({
                    id: r.id,
                    profileId: r.from_customer === customerId ? r.to_code : r.from_code,
                    direction: r.from_customer === customerId ? 'outgoing' : 'incoming',
                    note: r.note || '',
                    status: r.status,
                    time: r.created_at
                })),
            eventSignups: signups.map((r)=>r.event_id),
            aidHelped: helped.map((r)=>r.request_id),
            posts,
            aidRequests
        };
    }
    async likeProfile(customerId, profileId, kind = 'like') {
        const own = await this.requireOwnProfile(customerId);
        const target = await this.requireProfile(profileId);
        const existing = await this.db.execute((0, _drizzleorm.sql)`
      SELECT kind FROM aura_likes WHERE customer_id = ${customerId} AND profile_id = ${target.id}
    `);
        if (existing.length > 0) {
            await this.db.execute((0, _drizzleorm.sql)`DELETE FROM aura_likes WHERE customer_id = ${customerId} AND profile_id = ${target.id}`);
            await this.db.execute((0, _drizzleorm.sql)`
        DELETE FROM aura_matches
        WHERE (user_a = ${customerId} AND user_b = ${target.customer_id})
           OR (user_a = ${target.customer_id} AND user_b = ${customerId})
      `);
            return {
                liked: false,
                super: false,
                matched: false
            };
        }
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_likes (customer_id, profile_id, kind)
      VALUES (${customerId}, ${target.id}, ${kind})
      ON CONFLICT (customer_id, profile_id) DO UPDATE SET kind = EXCLUDED.kind
    `);
        let matched = false;
        if (target.customer_id) {
            const mutual = await this.db.execute((0, _drizzleorm.sql)`
        SELECT 1 FROM aura_likes
        WHERE customer_id = ${target.customer_id} AND profile_id = ${own.id}
        LIMIT 1
      `);
            if (mutual.length > 0) {
                const [a, b] = [
                    customerId,
                    target.customer_id
                ].sort();
                const [profileA, profileB] = a === customerId ? [
                    own.id,
                    target.id
                ] : [
                    target.id,
                    own.id
                ];
                await this.db.execute((0, _drizzleorm.sql)`
          INSERT INTO aura_matches (user_a, user_b, profile_a, profile_b)
          VALUES (${a}, ${b}, ${profileA}, ${profileB})
          ON CONFLICT (user_a, user_b) DO NOTHING
        `);
                matched = true;
            }
        }
        return {
            liked: true,
            super: kind === 'super',
            matched
        };
    }
    async passProfile(customerId, profileId) {
        const target = await this.requireProfile(profileId);
        const deleted = await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_passes WHERE customer_id = ${customerId} AND profile_id = ${target.id}
      RETURNING profile_id
    `);
        if (deleted.length > 0) return {
            passed: false
        };
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_passes (customer_id, profile_id) VALUES (${customerId}, ${target.id})
      ON CONFLICT DO NOTHING
    `);
        return {
            passed: true
        };
    }
    async sendFriendRequest(customerId, profileId, note = '') {
        const own = await this.requireOwnProfile(customerId);
        const target = await this.requireProfile(profileId);
        if (!target.customer_id) throw new _common.BadRequestException('示例资料暂不支持加好友');
        if (target.customer_id === customerId) throw new _common.BadRequestException('不能加自己');
        const reverse = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id FROM aura_friend_requests
      WHERE from_customer = ${target.customer_id} AND to_customer = ${customerId}
        AND status = 'pending'
      LIMIT 1
    `);
        if (reverse.length > 0) {
            const requestId = reverse[0].id;
            return this.respondFriendRequest(customerId, requestId, true);
        }
        const inserted = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_friend_requests
        (from_customer, to_customer, from_profile, to_profile, note)
      VALUES (${customerId}, ${target.customer_id}, ${own.id}, ${target.id}, ${String(note || '').slice(0, 200)})
      RETURNING id, status, created_at
    `);
        const r = inserted[0];
        return {
            id: r.id,
            status: r.status,
            time: r.created_at,
            direction: 'outgoing',
            profileId
        };
    }
    async respondFriendRequest(customerId, requestId, accept) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_friend_requests
      WHERE id = ${requestId} AND to_customer = ${customerId} AND status = 'pending'
      LIMIT 1
    `);
        const req = rows[0];
        if (!req) throw new _common.NotFoundException('好友申请不存在');
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_friend_requests SET status = ${accept ? 'accepted' : 'declined'}, responded_at = now()
      WHERE id = ${requestId}
    `);
        if (accept) {
            const [a, b] = [
                req.from_customer,
                req.to_customer
            ].sort();
            const [profileA, profileB] = a === req.from_customer ? [
                req.from_profile,
                req.to_profile
            ] : [
                req.to_profile,
                req.from_profile
            ];
            await this.db.execute((0, _drizzleorm.sql)`
        INSERT INTO aura_friends (user_a, user_b, profile_a, profile_b)
        VALUES (${a}, ${b}, ${profileA}, ${profileB})
        ON CONFLICT DO NOTHING
      `);
        }
        return {
            ok: true,
            status: accept ? 'accepted' : 'declined'
        };
    }
    async removeFriend(customerId, profileId) {
        const target = await this.requireProfile(profileId);
        if (!target.customer_id) return {
            ok: true
        };
        await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_friends
      WHERE (user_a = ${customerId} AND user_b = ${target.customer_id})
         OR (user_a = ${target.customer_id} AND user_b = ${customerId})
    `);
        return {
            ok: true
        };
    }
    async reportProfile(customerId, profileId, reason) {
        const text = String(reason || '').trim();
        if (!text) throw new _common.BadRequestException('举报原因不能为空');
        const target = await this.requireProfile(profileId);
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_reports (reporter_customer, profile_id, reason)
      VALUES (${customerId}, ${target.id}, ${text.slice(0, 1000)})
      RETURNING id, created_at
    `);
        const r = rows[0];
        return {
            id: r.id,
            time: r.created_at,
            status: 'open'
        };
    }
    async addPost(customerId, input) {
        const own = await this.requireOwnProfile(customerId);
        const text = String(input.text || '').trim();
        if (!text) throw new _common.BadRequestException('动态内容不能为空');
        const images = Array.isArray(input.images) ? input.images.filter((x)=>typeof x === 'string').slice(0, 6) : [];
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_posts
        (author_customer, author_profile, text_zh, text_en, mood_zh, mood_en, images)
      VALUES
        (${customerId}, ${own.id}, ${text}, ${text}, ${input.mood || ''}, ${input.mood || ''}, ${textArray(images)})
      RETURNING *
    `);
        return {
            ...this.mapPost(rows[0], customerId),
            authorId: own.code,
            mine: true
        };
    }
    async postsFor(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT p.*, pr.name_en, pr.name_zh, pr.photos, pr.code AS author_code,
             (SELECT COUNT(*)::int FROM aura_post_likes l WHERE l.post_id = p.id) AS likes,
             EXISTS(SELECT 1 FROM aura_post_likes l WHERE l.post_id = p.id AND l.customer_id = ${customerId}) AS liked
      FROM aura_posts p
      LEFT JOIN aura_profiles pr ON pr.id = p.author_profile
      WHERE p.status = 'active'
      ORDER BY p.created_at DESC
      LIMIT 100
    `);
        return rows.map((r)=>this.mapPost(r, customerId));
    }
    mapPost(r, customerId) {
        return {
            id: r.id,
            authorId: r.author_code || r.author_profile || 'me',
            authorName: r.name_en || r.name_zh || '',
            authorPhotos: r.photos || [],
            text: {
                zh: r.text_zh || r.text_en || '',
                en: r.text_en || r.text_zh || ''
            },
            mood: {
                zh: r.mood_zh || '',
                en: r.mood_en || ''
            },
            time: r.created_at,
            image: r.image || undefined,
            images: r.images || [],
            likes: Number(r.likes ?? r.like_count ?? 0),
            liked: !!r.liked,
            mine: r.author_customer === customerId
        };
    }
    async togglePostLike(customerId, postId) {
        const existing = await this.db.execute((0, _drizzleorm.sql)`
      SELECT 1 FROM aura_post_likes WHERE post_id = ${postId} AND customer_id = ${customerId}
    `);
        if (existing.length > 0) {
            await this.db.execute((0, _drizzleorm.sql)`DELETE FROM aura_post_likes WHERE post_id = ${postId} AND customer_id = ${customerId}`);
            return {
                liked: false
            };
        }
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_post_likes (post_id, customer_id) VALUES (${postId}, ${customerId})
      ON CONFLICT DO NOTHING
    `);
        return {
            liked: true
        };
    }
    async addComment(customerId, postId, body) {
        const own = await this.requireOwnProfile(customerId);
        const text = String(body || '').trim();
        if (!text) throw new _common.BadRequestException('评论不能为空');
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_comments (post_id, author_customer, author_profile, body)
      VALUES (${postId}, ${customerId}, ${own.id}, ${text.slice(0, 500)})
      RETURNING id, created_at
    `);
        return {
            id: rows[0].id,
            text,
            time: rows[0].created_at,
            authorId: own.id
        };
    }
    async toggleEventSignup(customerId, eventId) {
        const key = String(eventId || '').trim();
        if (!key) throw new _common.BadRequestException('活动 ID 不能为空');
        const deleted = await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_event_signups WHERE event_id = ${key} AND customer_id = ${customerId}
      RETURNING event_id
    `);
        if (deleted.length > 0) return {
            joined: false
        };
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_event_signups (event_id, customer_id) VALUES (${key}, ${customerId})
      ON CONFLICT DO NOTHING
    `);
        return {
            joined: true
        };
    }
    async addAidRequest(customerId, input) {
        const own = await this.requireOwnProfile(customerId);
        const title = String(input.title || '').trim();
        const story = String(input.story || '').trim();
        if (!title || !story) throw new _common.BadRequestException('标题和说明不能为空');
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_aid_requests
        (author_customer, author_profile, title_zh, title_en, kind, amount, story_zh, story_en, anonymous)
      VALUES
        (${customerId}, ${own.id}, ${title}, ${title}, ${input.kind || 'other'},
         ${Number(input.amount) || 0}, ${story}, ${story}, ${!!input.anonymous})
      RETURNING *
    `);
        return this.mapAid(rows[0]);
    }
    async listAidRequests(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT a.*, pr.name_en, pr.name_zh, pr.code AS author_code,
             (SELECT COUNT(*)::int FROM aura_aid_helpers h WHERE h.request_id = a.id) AS helpers_count,
             EXISTS(SELECT 1 FROM aura_aid_helpers h WHERE h.request_id = a.id AND h.customer_id = ${customerId}) AS helped
      FROM aura_aid_requests a
      LEFT JOIN aura_profiles pr ON pr.id = a.author_profile
      WHERE a.status IN ('approved', 'pending') AND (a.status = 'approved' OR a.author_customer = ${customerId})
      ORDER BY a.created_at DESC
      LIMIT 100
    `);
        return rows.map((r)=>({
                ...this.mapAid(r),
                helped: !!r.helped
            }));
    }
    mapAid(r) {
        return {
            id: r.id,
            authorId: r.author_code || r.author_profile || 'me',
            authorName: r.anonymous ? '' : r.name_en || r.name_zh || '',
            title: {
                zh: r.title_zh,
                en: r.title_en
            },
            kind: r.kind,
            amount: Number(r.amount || 0),
            story: {
                zh: r.story_zh,
                en: r.story_en
            },
            anonymous: !!r.anonymous,
            status: r.status,
            time: r.created_at,
            helpers: Number(r.helpers_count ?? r.helpers ?? 0)
        };
    }
    async toggleAidHelp(customerId, requestId) {
        const deleted = await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_aid_helpers WHERE request_id = ${requestId} AND customer_id = ${customerId}
      RETURNING request_id
    `);
        if (deleted.length > 0) return {
            helped: false
        };
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_aid_helpers (request_id, customer_id) VALUES (${requestId}, ${customerId})
      ON CONFLICT DO NOTHING
    `);
        return {
            helped: true
        };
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
        const key = String(profileId || '').trim();
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_profiles
      WHERE (code = ${key} OR id::text = ${key}) AND status = 'active'
      LIMIT 1
    `);
        const row = rows[0];
        if (!row) throw new _common.NotFoundException('会员不存在');
        return row;
    }
    async findProfileAny(profileId) {
        const key = String(profileId || '').trim();
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_profiles WHERE code = ${key} OR id::text = ${key} LIMIT 1
    `);
        const row = rows[0];
        if (!row) throw new _common.NotFoundException('会员不存在');
        return row;
    }
    async toggleSave(customerId, profileId) {
        const target = await this.requireProfile(profileId);
        const deleted = await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_saves
      WHERE customer_id = ${customerId} AND profile_id = ${target.id}
      RETURNING profile_id
    `);
        if (deleted.length > 0) {
            return {
                saved: false
            };
        }
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_saves (customer_id, profile_id)
      VALUES (${customerId}, ${target.id})
      ON CONFLICT DO NOTHING
    `);
        return {
            saved: true
        };
    }
    async toggleBlock(customerId, profileId) {
        const target = await this.requireProfile(profileId);
        const deleted = await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_blocks
      WHERE customer_id = ${customerId} AND profile_id = ${target.id}
      RETURNING profile_id
    `);
        if (deleted.length > 0) {
            return {
                blocked: false
            };
        }
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_blocks (customer_id, profile_id)
      VALUES (${customerId}, ${target.id})
      ON CONFLICT DO NOTHING
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      DELETE FROM aura_saves
      WHERE customer_id = ${customerId} AND profile_id = ${target.id}
    `);
        return {
            blocked: true
        };
    }
    async listThreads(customerId) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT t.id AS thread_id, t.profile_id, t.last_message_at, t.last_read_at,
             p.*,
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
                id: r.thread_id,
                profileId: r.profile_id,
                lastMessageAt: r.last_message_at,
                lastBody: r.last_body || '',
                lastSender: r.last_sender || '',
                unread: Number(r.unread || 0),
                member: mapProfile({
                    ...r,
                    id: r.profile_id
                })
            }));
    }
    async openThread(customerId, profileId) {
        const target = await this.requireProfile(profileId);
        const blocked = await this.db.execute((0, _drizzleorm.sql)`
      SELECT 1 FROM aura_blocks
      WHERE customer_id = ${customerId} AND profile_id = ${target.id}
      LIMIT 1
    `);
        if (blocked.length > 0) {
            throw new _common.ForbiddenException('已屏蔽该会员');
        }
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_threads (customer_id, profile_id)
      VALUES (${customerId}, ${target.id})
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
            // 拦截也要留痕：后台「风控」里能看到谁在试图换联系方式
            await this.logRisk(threadId, customerId, leak.ruleId, text);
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
        // 真实会员之间的双向投递：同时写入对方的会话，保证换设备/换账号能看到
        const ownProfile = await this.findProfileByCustomer(customerId);
        const peerRows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT customer_id, code FROM aura_profiles WHERE id = ${thread.profile_id} LIMIT 1
    `);
        const peer = peerRows[0];
        if (ownProfile && peer?.customer_id) {
            const reciprocal = await this.db.execute((0, _drizzleorm.sql)`
        INSERT INTO aura_threads (customer_id, profile_id)
        VALUES (${peer.customer_id}, ${ownProfile.id})
        ON CONFLICT (customer_id, profile_id)
        DO UPDATE SET last_message_at = now()
        RETURNING id
      `);
            const reciprocalId = reciprocal[0].id;
            await this.db.execute((0, _drizzleorm.sql)`
        INSERT INTO aura_messages (thread_id, sender, body)
        VALUES (${reciprocalId}, 'profile', ${text})
      `);
            await this.db.execute((0, _drizzleorm.sql)`
        UPDATE aura_threads SET last_message_at = now() WHERE id = ${reciprocalId}
      `);
        }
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
                const days = _auraconstants.AURA_VIP_DAYS[order.tier || ''] || 30;
                const extraSuper = order.tier === 'diamond' || order.tier === 'yearly' ? 50 : order.tier === 'gold' ? 15 : 5;
                const extraBoosts = order.tier === 'diamond' || order.tier === 'yearly' ? 15 : order.tier === 'gold' ? 5 : 1;
                await tx.execute((0, _drizzleorm.sql)`
          INSERT INTO aura_memberships
            (customer_id, tier, active_until, credits, super_likes, boosts)
          VALUES
            (${order.customer_id}, ${order.tier}, now() + make_interval(days => ${days}),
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
           circle, intent, contact_type, contact_value,
           verified, vip, online, match_score, newest_order, is_demo, status)
        VALUES
          (${code}, ${p.customerId || null}, ${nameEn}, ${p.name_zh || p.nameZh || nameEn},
           ${Number(p.age || 0)}, ${p.gender || 'female'}, ${p.country || ''},
           ${p.countryCode || p.country_code || ''}, ${p.city || ''}, ${p.flag || ''},
           ${p.role_en || p.roleEn || ''}, ${p.role_zh || p.roleZh || ''},
           ${p.bio_en || p.bioEn || ''}, ${p.bio_zh || p.bioZh || ''},
           ${textArray(photos)}, ${Number(p.heightCm || p.height_cm || 0)}, ${p.langs || ''},
           ${p.dynamicKey || p.dynamic_key || 'all'}, ${p.dynamic_en || ''}, ${p.dynamic_zh || ''},
           ${p.ind_en || ''}, ${p.ind_zh || ''},
           ${textArray(p.tags_en)},
           ${textArray(p.tags_zh)},
           ${p.circle || 'both'}, ${p.intent || p.lookingFor || 'all'},
           ${p.contactType || p.contact_type || 'wechat'},
           ${p.contactValue || p.contact_value || ''},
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
          circle = EXCLUDED.circle,
          intent = EXCLUDED.intent,
          contact_type = EXCLUDED.contact_type,
          contact_value = EXCLUDED.contact_value,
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
    async adminOverview() {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT
        (SELECT COUNT(*)::int FROM aura_profiles WHERE customer_id IS NOT NULL) AS real_members,
        (SELECT COUNT(*)::int FROM aura_profiles WHERE customer_id IS NULL) AS demo_members,
        (SELECT COUNT(*)::int FROM aura_memberships WHERE active_until > now() AND tier <> 'guest') AS active_vip,
        (SELECT COUNT(*)::int FROM aura_messages) AS messages,
        (SELECT COUNT(*)::int FROM aura_reports WHERE status = 'open') AS open_reports,
        (SELECT COUNT(*)::int FROM aura_orders WHERE status = 'paid') AS paid_orders,
        (SELECT COALESCE(SUM(amount_aed), 0)::text FROM aura_orders WHERE status = 'paid') AS revenue,
        (SELECT COUNT(*)::int FROM aura_posts WHERE status = 'active') AS posts,
        (SELECT COUNT(*)::int FROM aura_threads) AS threads
    `);
        return rows[0];
    }
    async adminMembers(query = '') {
        const q = `%${String(query || '').trim()}%`;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT p.*,
             to_jsonb(c)->>'email' AS email,
             to_jsonb(c)->>'phone' AS phone,
             to_jsonb(c)->>'status' AS customer_status,
             to_jsonb(c)->>'created_at' AS joined_at,
             to_jsonb(m)->>'tier' AS tier,
             to_jsonb(m)->>'active_until' AS active_until,
             to_jsonb(m)->>'seller_tier' AS seller_tier
      FROM aura_profiles p
      LEFT JOIN customers c ON c.id = p.customer_id
      LEFT JOIN aura_memberships m ON m.customer_id = p.customer_id
      WHERE p.is_demo = false
        AND (${query.trim() === ''} OR p.name_en ILIKE ${q} OR p.name_zh ILIKE ${q} OR p.city ILIKE ${q} OR c.email ILIKE ${q})
      ORDER BY p.created_at DESC
      LIMIT 200
    `);
        return rows.map((r)=>({
                ...mapProfile(r),
                email: r.email || '',
                phone: r.phone || '',
                customerStatus: r.customer_status || '',
                joinedAt: r.joined_at,
                membershipTier: r.tier || 'guest',
                membershipUntil: r.active_until,
                sellerTier: r.seller_tier || 'none'
            }));
    }
    async adminUpdateProfile(id, patch, adminId = '') {
        const current = await this.findProfileAny(id);
        const name = String(patch.name ?? current.name_en ?? '').trim();
        const status = [
            'active',
            'hidden',
            'banned'
        ].includes(String(patch.status)) ? String(patch.status) : current.status;
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_profiles SET
        name_en = ${name}, name_zh = ${name},
        age = ${Number(patch.age ?? current.age) || 0},
        city = ${String(patch.city ?? current.city)},
        role_en = ${String(patch.role ?? current.role_en)},
        role_zh = ${String(patch.role ?? current.role_zh)},
        circle = ${String(patch.circle ?? current.circle ?? 'both')},
        contact_type = ${String(patch.contactType ?? current.contact_type ?? 'wechat')},
        contact_value = ${String(patch.contactValue ?? current.contact_value ?? '')},
        bio_en = ${String(patch.bio ?? current.bio_en ?? '')},
        bio_zh = ${String(patch.bio ?? current.bio_zh ?? '')},
        photos = ${textArray(Array.isArray(patch.photos) ? patch.photos : current.photos || [])},
        vip = ${patch.vip ?? current.vip},
        verified = ${patch.verified ?? current.verified},
        online = ${patch.online ?? current.online},
        status = ${status},
        updated_at = now()
      WHERE id = ${id}
    `);
        await this.audit(adminId, 'profile.update', id);
        return {
            ok: true
        };
    }
    async adminReports(status = 'open') {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT r.*, p.name_en, p.name_zh, p.code,
             c.email AS reporter_email
      FROM aura_reports r
      LEFT JOIN aura_profiles p ON p.id = r.profile_id
      LEFT JOIN customers c ON c.id = r.reporter_customer
      WHERE (${status === 'all'} OR r.status = ${status})
      ORDER BY r.created_at DESC
      LIMIT 200
    `);
        return rows.map((r)=>({
                id: r.id,
                reason: r.reason,
                status: r.status,
                time: r.created_at,
                reporterEmail: r.reporter_email || '',
                profileId: r.profile_id,
                profileName: r.name_en || r.name_zh || '',
                profileCode: r.code || ''
            }));
    }
    async adminResolveReport(id, status, adminId = '') {
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_reports SET status = ${status}, resolved_at = now() WHERE id = ${id}
    `);
        await this.audit(adminId, `report.${status}`, id);
        return {
            ok: true
        };
    }
    async adminOrders() {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT o.*, c.email, c.full_name, c.phone,
             i.title_en AS item_title_en, i.title_zh AS item_title_zh,
             i.photos AS item_photos, i.category AS item_category,
             i.price_aed AS item_price,
             sp.name_en AS seller_name_en, sp.name_zh AS seller_name_zh,
             sp.code AS seller_code, sp.id AS seller_profile_id,
             sc.email AS seller_email, sc.phone AS seller_phone
      FROM aura_orders o
      LEFT JOIN customers c ON c.id = o.customer_id
      LEFT JOIN aura_showcase_items i ON i.id = o.item_id
      LEFT JOIN aura_profiles sp ON sp.id = i.seller_profile_id
      LEFT JOIN customers sc ON sc.id = sp.customer_id
      ORDER BY o.created_at DESC
      LIMIT 300
    `);
        return rows.map((r)=>({
                ...r,
                itemTitleZh: r.item_title_zh || '',
                itemTitleEn: r.item_title_en || '',
                itemPhoto: (r.item_photos || [])[0] || '',
                itemCategory: r.item_category || '',
                itemPrice: r.item_price === null || r.item_price === undefined ? null : Number(r.item_price),
                sellerName: r.seller_name_en || r.seller_name_zh || '',
                sellerCode: r.seller_code || '',
                sellerId: r.seller_profile_id || '',
                sellerEmail: r.seller_email || '',
                sellerPhone: r.seller_phone || '',
                buyerName: r.full_name || '',
                buyerEmail: r.email || '',
                buyerPhone: r.phone || ''
            }));
    }
    async adminGrantMembership(customerId, tier, days, adminId = '') {
        const safeTier = String(tier || 'monthly');
        const safeDays = Math.max(1, Math.min(3650, Number(days) || 30));
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_memberships (customer_id, tier, active_until, credits)
      VALUES (${customerId}, ${safeTier}, now() + make_interval(days => ${safeDays}), 0)
      ON CONFLICT (customer_id) DO UPDATE SET
        tier = EXCLUDED.tier,
        active_until = GREATEST(COALESCE(aura_memberships.active_until, now()), EXCLUDED.active_until),
        updated_at = now()
    `);
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_profiles SET vip = true, updated_at = now() WHERE customer_id = ${customerId}
    `);
        await this.audit(adminId, 'membership.grant', customerId);
        return {
            ok: true
        };
    }
    async adminSettings() {
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT data FROM aura_settings WHERE id = 1`);
        return rows[0]?.data || {};
    }
    async adminSaveSettings(data, adminId = '') {
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_settings SET data = ${JSON.stringify(data)}::jsonb, updated_at = now() WHERE id = 1
    `);
        await this.audit(adminId, 'settings.save', 'aura');
        return {
            ok: true
        };
    }
    // ───────────── 后台：会员档案 / 建号 / 改资料 / 聊天 / 橱窗 / 风控 ─────────────
    async adminMemberDetail(id) {
        const key = String(id || '').trim();
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT p.*,
             to_jsonb(c)->>'email' AS email,
             to_jsonb(c)->>'phone' AS phone,
             to_jsonb(c)->>'full_name' AS full_name,
             to_jsonb(c)->>'status' AS customer_status,
             to_jsonb(c)->>'created_at' AS joined_at,
             to_jsonb(m)->>'tier' AS tier,
             to_jsonb(m)->>'active_until' AS active_until,
             to_jsonb(m)->>'seller_tier' AS seller_tier,
             to_jsonb(m)->>'seller_active_until' AS seller_active_until,
             to_jsonb(m)->>'credits' AS credits
      FROM aura_profiles p
      LEFT JOIN customers c ON c.id = p.customer_id
      LEFT JOIN aura_memberships m ON m.customer_id = p.customer_id
      WHERE p.id::text = ${key} OR p.customer_id::text = ${key}
      LIMIT 1
    `);
        const r = rows[0];
        if (!r) throw new _common.NotFoundException('会员不存在');
        const counts = await this.db.execute((0, _drizzleorm.sql)`
      SELECT
        (SELECT COUNT(*)::int FROM aura_posts WHERE customer_id = ${r.customer_id}) AS posts,
        (SELECT COUNT(*)::int FROM aura_threads WHERE customer_id = ${r.customer_id}) AS threads,
        (SELECT COUNT(*)::int FROM aura_showcase_items WHERE seller_profile_id = ${r.id}) AS showcase
    `);
        const showcase = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, category, title_en, title_zh, desc_en, desc_zh, price_aed, photos,
             status, sort_order, created_at
      FROM aura_showcase_items
      WHERE seller_profile_id = ${r.id}
      ORDER BY created_at DESC
      LIMIT 60
    `);
        return {
            id: r.id,
            customerId: r.customer_id || '',
            code: r.code || '',
            name: r.name_en || r.name_zh || '',
            nameZh: r.name_zh || '',
            age: Number(r.age || 0),
            gender: r.gender || '',
            country: r.country || '',
            city: r.city || '',
            flag: r.flag || '',
            role: r.role_en || '',
            circle: r.circle || 'both',
            intent: r.intent || '',
            contactType: r.contact_type || '',
            contactValue: r.contact_value || '',
            bioEn: r.bio_en || '',
            bioZh: r.bio_zh || '',
            photos: r.photos || [],
            heightCm: Number(r.height_cm || 0),
            langs: r.langs || '',
            tagsEn: r.tags_en || [],
            tagsZh: r.tags_zh || [],
            vip: !!r.vip,
            verified: !!r.verified,
            online: !!r.online,
            status: r.status || 'active',
            createdAt: r.created_at,
            email: r.email || '',
            phone: r.phone || '',
            fullName: r.full_name || '',
            customerStatus: r.customer_status || '',
            joinedAt: r.joined_at || r.created_at,
            tier: r.tier || 'guest',
            activeUntil: r.active_until || null,
            sellerTier: r.seller_tier || 'none',
            sellerActiveUntil: r.seller_active_until || null,
            credits: Number(r.credits || 0),
            counts: {
                posts: Number(counts[0]?.posts || 0),
                threads: Number(counts[0]?.threads || 0),
                showcase: Number(counts[0]?.showcase || 0)
            },
            showcase: showcase.map((s)=>({
                    id: s.id,
                    category: s.category,
                    titleEn: s.title_en,
                    titleZh: s.title_zh,
                    descEn: s.desc_en,
                    descZh: s.desc_zh,
                    priceAED: Number(s.price_aed),
                    photos: s.photos || [],
                    status: s.status,
                    sortOrder: s.sort_order,
                    createdAt: s.created_at
                }))
        };
    }
    async adminCreateMember(input, adminId = '') {
        const account = String(input?.account || '').trim();
        const password = String(input?.password || '');
        const name = String(input?.name || '').trim();
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account);
        if (!account || !password || !name) {
            throw new _common.BadRequestException('昵称、登录账号、密码不能为空');
        }
        if (password.length < 6) throw new _common.BadRequestException('密码至少 6 位');
        const age = Number(input?.age || 0);
        if (age && age < 18) throw new _common.BadRequestException('仅限 18 岁以上用户');
        const auth = await this.authService.register({
            email: isEmail ? account : undefined,
            phone: isEmail ? undefined : account,
            password,
            fullName: name
        });
        const profile = await this.upsertOwnProfile(auth.customer.id, {
            name,
            age,
            gender: String(input?.gender || 'female'),
            circle: String(input?.circle || 'both'),
            country: String(input?.country || ''),
            city: String(input?.city || ''),
            contactType: String(input?.contactType || 'wechat'),
            contactValue: String(input?.contactValue || ''),
            role: String(input?.role || 'classic'),
            photos: Array.isArray(input?.photos) ? input.photos : []
        });
        const bio = String(input?.bio || '');
        const heightCm = Number(input?.heightCm || 0);
        const langs = String(input?.langs || '');
        const tags = Array.isArray(input?.tags) ? input.tags.filter((x)=>typeof x === 'string') : [];
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_profiles SET
        bio_en = ${bio}, bio_zh = ${bio},
        height_cm = ${heightCm}, langs = ${langs},
        tags_en = ${textArray(tags)}, tags_zh = ${textArray(tags)},
        verified = ${!!input?.verified},
        updated_at = now()
      WHERE id = ${profile.id}
    `);
        const vipDays = Number(input?.vipDays || 0);
        if (vipDays > 0) {
            await this.adminGrantMembership(auth.customer.id, String(input?.vipTier || 'monthly'), vipDays, adminId);
        }
        if (input?.sellerTier && input.sellerTier !== 'none') {
            await this.adminSetSellerTier(auth.customer.id, String(input.sellerTier), Number(input?.sellerDays || 365), adminId);
        }
        await this.audit(adminId, 'member.create', auth.customer.id);
        return this.adminMemberDetail(profile.id);
    }
    async adminUpdateMember(id, patch, adminId = '') {
        const detail = await this.adminMemberDetail(id);
        const pick = (key, fallback)=>patch?.[key] === undefined ? fallback : patch[key];
        const name = String(pick('name', detail.name) || '').trim();
        if (!name) throw new _common.BadRequestException('昵称不能为空');
        const age = Number(pick('age', detail.age)) || 0;
        if (age && age < 18) throw new _common.BadRequestException('仅限 18 岁以上用户');
        const photos = Array.isArray(patch?.photos) ? patch.photos.filter((x)=>typeof x === 'string' && x.trim()).slice(0, 8) : detail.photos;
        const status = [
            'active',
            'hidden',
            'banned'
        ].includes(String(patch?.status)) ? String(patch.status) : detail.status;
        const circle = [
            'vanilla',
            'kink',
            'both'
        ].includes(String(patch?.circle)) ? String(patch.circle) : detail.circle;
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_profiles SET
        name_en = ${name},
        name_zh = ${String(pick('nameZh', detail.nameZh) || name)},
        age = ${age},
        gender = ${String(pick('gender', detail.gender))},
        country = ${String(pick('country', detail.country))},
        role_en = ${String(pick('role', detail.role))},
        role_zh = ${String(pick('role', detail.role))},
        circle = ${circle},
        contact_type = ${String(pick('contactType', detail.contactType))},
        contact_value = ${String(pick('contactValue', detail.contactValue))},
        bio_en = ${String(pick('bioEn', detail.bioEn))},
        bio_zh = ${String(pick('bioZh', detail.bioZh))},
        photos = ${textArray(photos)},
        height_cm = ${Number(pick('heightCm', detail.heightCm)) || 0},
        langs = ${String(pick('langs', detail.langs))},
        tags_en = ${textArray(Array.isArray(patch?.tagsEn) ? patch.tagsEn : detail.tagsEn)},
        tags_zh = ${textArray(Array.isArray(patch?.tagsZh) ? patch.tagsZh : detail.tagsZh)},
        vip = ${patch?.vip ?? detail.vip},
        verified = ${patch?.verified ?? detail.verified},
        online = ${patch?.online ?? detail.online},
        status = ${status},
        updated_at = now()
      WHERE id = ${detail.id}
    `);
        if (detail.customerId) {
            const email = patch?.email !== undefined ? String(patch.email).trim().toLowerCase() : null;
            const phone = patch?.phone !== undefined ? String(patch.phone).trim() : null;
            const fullName = patch?.fullName !== undefined ? String(patch.fullName) : null;
            if (email !== null || phone !== null || fullName !== null) {
                await this.db.execute((0, _drizzleorm.sql)`
          UPDATE customers SET
            email = COALESCE(${email}, email),
            phone = COALESCE(${phone}, phone),
            full_name = COALESCE(${fullName}, full_name),
            updated_at = now()
          WHERE id = ${detail.customerId}
        `);
            }
            if (patch?.password) {
                const pwd = String(patch.password);
                if (pwd.length < 6) throw new _common.BadRequestException('密码至少 6 位');
                const hash = await _bcryptjs.hash(pwd, 10);
                await this.db.execute((0, _drizzleorm.sql)`
          UPDATE customers SET password_hash = ${hash}, updated_at = now()
          WHERE id = ${detail.customerId}
        `);
            }
            if (patch?.sellerTier !== undefined) {
                await this.adminSetSellerTier(detail.customerId, String(patch.sellerTier), Number(patch?.sellerDays || 365), adminId);
            }
        }
        await this.audit(adminId, 'member.update', detail.id);
        return this.adminMemberDetail(detail.id);
    }
    async adminSetSellerTier(customerId, tier, days, adminId = '') {
        const safeTier = [
            'none',
            'silver',
            'gold'
        ].includes(String(tier)) ? String(tier) : 'none';
        const safeDays = Math.max(1, Math.min(3650, Number(days) || 365));
        const until = safeTier === 'none' ? null : new Date(Date.now() + safeDays * 86400000);
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_memberships (customer_id, tier, seller_tier, seller_active_until, credits)
      VALUES (${customerId}, 'guest', ${safeTier}, ${until}, 0)
      ON CONFLICT (customer_id) DO UPDATE SET
        seller_tier = EXCLUDED.seller_tier,
        seller_active_until = EXCLUDED.seller_active_until,
        updated_at = now()
    `);
        await this.audit(adminId, `seller.${safeTier}`, customerId);
        return {
            ok: true,
            sellerTier: safeTier,
            sellerActiveUntil: until
        };
    }
    async adminDeleteMember(id, adminId = '') {
        const detail = await this.adminMemberDetail(id);
        if (detail.customerId) {
            await this.db.execute((0, _drizzleorm.sql)`DELETE FROM customers WHERE id = ${detail.customerId}`);
        } else {
            await this.db.execute((0, _drizzleorm.sql)`DELETE FROM aura_profiles WHERE id = ${detail.id}`);
        }
        await this.audit(adminId, 'member.delete', detail.id);
        return {
            ok: true
        };
    }
    async adminThreads(query = '') {
        const keyword = String(query || '').trim();
        const q = `%${keyword}%`;
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT t.id, t.customer_id, t.profile_id, t.last_message_at,
             p.name_en AS peer_name_en, p.name_zh AS peer_name_zh, p.code AS peer_code,
             p.photos AS peer_photos, p.flag AS peer_flag,
             c.email, c.phone, c.full_name,
             own.name_en AS own_name_en, own.name_zh AS own_name_zh,
             (SELECT COUNT(*)::int FROM aura_messages m WHERE m.thread_id = t.id) AS msg_count,
             (SELECT m.body FROM aura_messages m WHERE m.thread_id = t.id
               ORDER BY m.created_at DESC LIMIT 1) AS last_body
      FROM aura_threads t
      JOIN aura_profiles p ON p.id = t.profile_id
      LEFT JOIN aura_profiles own ON own.customer_id = t.customer_id
      LEFT JOIN customers c ON c.id = t.customer_id
      WHERE (${keyword === ''}
             OR p.name_en ILIKE ${q} OR p.name_zh ILIKE ${q} OR p.code ILIKE ${q}
             OR own.name_en ILIKE ${q} OR own.name_zh ILIKE ${q}
             OR c.email ILIKE ${q} OR c.phone ILIKE ${q})
      ORDER BY t.last_message_at DESC NULLS LAST
      LIMIT 200
    `);
        return rows.map((r)=>({
                id: r.id,
                customerId: r.customer_id,
                ownerName: r.own_name_en || r.own_name_zh || r.full_name || r.email || '会员',
                ownerEmail: r.email || '',
                ownerPhone: r.phone || '',
                peerName: r.peer_name_en || r.peer_name_zh || '',
                peerCode: r.peer_code || '',
                peerPhoto: (r.peer_photos || [])[0] || '',
                peerFlag: r.peer_flag || '',
                messageCount: Number(r.msg_count || 0),
                lastBody: r.last_body || '',
                lastMessageAt: r.last_message_at
            }));
    }
    async adminThreadMessages(threadId) {
        const threadRows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT t.id, t.customer_id, t.profile_id,
             p.name_en AS peer_name_en, p.name_zh AS peer_name_zh, p.code AS peer_code,
             own.name_en AS own_name_en, own.name_zh AS own_name_zh,
             c.email, c.phone
      FROM aura_threads t
      JOIN aura_profiles p ON p.id = t.profile_id
      LEFT JOIN aura_profiles own ON own.customer_id = t.customer_id
      LEFT JOIN customers c ON c.id = t.customer_id
      WHERE t.id::text = ${String(threadId)}
      LIMIT 1
    `);
        const thread = threadRows[0];
        if (!thread) throw new _common.NotFoundException('会话不存在');
        const messages = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id, sender, body, created_at
      FROM aura_messages
      WHERE thread_id = ${thread.id}
      ORDER BY created_at ASC
      LIMIT 500
    `);
        const risk = await this.ensureRiskTable().then(()=>this.db.execute((0, _drizzleorm.sql)`
        SELECT id, body_excerpt, rule_id, created_at
        FROM aura_risk_events
        WHERE thread_id = ${thread.id}
        ORDER BY created_at DESC
        LIMIT 50
      `));
        return {
            thread: {
                id: thread.id,
                ownerName: thread.own_name_en || thread.own_name_zh || thread.email || '会员',
                ownerEmail: thread.email || '',
                ownerPhone: thread.phone || '',
                peerName: thread.peer_name_en || thread.peer_name_zh || '',
                peerCode: thread.peer_code || ''
            },
            messages: messages.map((m)=>({
                    id: m.id,
                    sender: m.sender,
                    text: m.body,
                    time: m.created_at
                })),
            risk: risk.map((r)=>({
                    id: r.id,
                    excerpt: r.body_excerpt,
                    ruleId: r.rule_id,
                    time: r.created_at
                }))
        };
    }
    async ensureRiskTable() {
        if (this.riskReady) return;
        await this.db.execute((0, _drizzleorm.sql)`
      CREATE TABLE IF NOT EXISTS aura_risk_events (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        thread_id uuid,
        customer_id uuid,
        rule_id text NOT NULL DEFAULT '',
        body_excerpt text NOT NULL DEFAULT '',
        created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
        await this.db.execute((0, _drizzleorm.sql)`CREATE INDEX IF NOT EXISTS idx_aura_risk_created ON aura_risk_events (created_at DESC)`);
        this.riskReady = true;
    }
    async logRisk(threadId, customerId, ruleId, body) {
        try {
            await this.ensureRiskTable();
            await this.db.execute((0, _drizzleorm.sql)`
        INSERT INTO aura_risk_events (thread_id, customer_id, rule_id, body_excerpt)
        VALUES (${threadId}, ${customerId}, ${ruleId || ''}, ${String(body).slice(0, 240)})
      `);
        } catch  {
        /* 风控留痕失败不影响发送主流程 */ }
    }
    async adminRiskEvents(limit = 100) {
        await this.ensureRiskTable();
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT r.id, r.thread_id, r.rule_id, r.body_excerpt, r.created_at,
             c.email, c.phone, p.name_en, p.name_zh, p.code
      FROM aura_risk_events r
      LEFT JOIN customers c ON c.id = r.customer_id
      LEFT JOIN aura_profiles p ON p.customer_id = r.customer_id
      ORDER BY r.created_at DESC
      LIMIT ${Math.max(1, Math.min(500, Number(limit) || 100))}
    `);
        return rows.map((r)=>({
                id: r.id,
                threadId: r.thread_id,
                ruleId: r.rule_id,
                excerpt: r.body_excerpt,
                time: r.created_at,
                memberName: r.name_en || r.name_zh || r.email || '',
                email: r.email || '',
                phone: r.phone || '',
                code: r.code || ''
            }));
    }
    async adminShowcases(status = '') {
        const wanted = [
            'active',
            'hidden',
            'sold'
        ].includes(String(status)) ? String(status) : '';
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT i.*, p.name_en AS seller_name_en, p.name_zh AS seller_name_zh,
             p.code AS seller_code, p.customer_id AS seller_customer_id,
             p.photos AS seller_photos,
             sc.email AS seller_email, sc.phone AS seller_phone,
             m.seller_tier AS seller_tier, m.seller_active_until AS seller_active_until
      FROM aura_showcase_items i
      LEFT JOIN aura_profiles p ON p.id = i.seller_profile_id
      LEFT JOIN customers sc ON sc.id = p.customer_id
      LEFT JOIN aura_memberships m ON m.customer_id = p.customer_id
      WHERE (${wanted === ''} OR i.status = ${wanted})
      ORDER BY CASE WHEN i.status = 'active' THEN 0 WHEN i.status = 'sold' THEN 1 ELSE 2 END,
               i.created_at DESC
      LIMIT 300
    `);
        const stats = await this.db.execute((0, _drizzleorm.sql)`
      SELECT
        COUNT(*) FILTER (WHERE status = 'active')::int AS active,
        COUNT(*) FILTER (WHERE status = 'sold')::int AS sold,
        COUNT(*) FILTER (WHERE status = 'hidden')::int AS hidden,
        COUNT(*)::int AS total,
        COALESCE(SUM(price_aed) FILTER (WHERE status = 'active'), 0) AS active_value
      FROM aura_showcase_items
    `);
        const items = rows.map((i)=>({
                id: i.id,
                sellerId: i.seller_profile_id,
                sellerName: i.seller_name_en || i.seller_name_zh || '',
                sellerCode: i.seller_code || '',
                sellerCustomerId: i.seller_customer_id || '',
                sellerPhoto: (i.seller_photos || [])[0] || '',
                sellerEmail: i.seller_email || '',
                sellerPhone: i.seller_phone || '',
                sellerTier: i.seller_tier || 'none',
                sellerUntil: i.seller_active_until || null,
                category: i.category,
                titleEn: i.title_en,
                titleZh: i.title_zh,
                descEn: i.desc_en,
                descZh: i.desc_zh,
                priceAED: Number(i.price_aed),
                photos: i.photos || [],
                status: i.status,
                sortOrder: i.sort_order,
                createdAt: i.created_at
            }));
        return {
            items,
            stats: {
                active: Number(stats[0]?.active || 0),
                sold: Number(stats[0]?.sold || 0),
                hidden: Number(stats[0]?.hidden || 0),
                total: Number(stats[0]?.total || 0),
                activeValue: Number(stats[0]?.active_value || 0)
            }
        };
    }
    async resolveSellerProfileId(key) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT id FROM aura_profiles
      WHERE id::text = ${String(key)} OR customer_id::text = ${String(key)} OR code = ${String(key)}
      LIMIT 1
    `);
        if (!rows[0]) throw new _common.NotFoundException('卖家档案不存在');
        return rows[0].id;
    }
    async adminCreateShowcase(input, adminId = '') {
        const sellerKey = String(input?.sellerId || '').trim();
        if (!sellerKey) throw new _common.BadRequestException('请选择卖家会员');
        const sellerProfileId = await this.resolveSellerProfileId(sellerKey);
        const photos = Array.isArray(input?.photos) ? input.photos.filter((x)=>typeof x === 'string' && x.trim()).slice(0, 8) : [];
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_showcase_items
        (seller_profile_id, category, title_en, title_zh, desc_en, desc_zh,
         price_aed, photos, status, sort_order)
      VALUES
        (${sellerProfileId}, ${String(input?.category || 'stockings')},
         ${String(input?.titleEn || input?.titleZh || '')}, ${String(input?.titleZh || input?.titleEn || '')},
         ${String(input?.descEn || '')}, ${String(input?.descZh || '')},
         ${Number(input?.priceAED || 0)}, ${textArray(photos)},
         ${[
            'active',
            'hidden',
            'sold'
        ].includes(String(input?.status)) ? String(input.status) : 'active'},
         ${Number(input?.sortOrder || 0)})
      RETURNING id
    `);
        await this.audit(adminId, 'showcase.create', String(rows[0]?.id || ''));
        return {
            ok: true,
            id: rows[0]?.id
        };
    }
    async adminUpdateShowcase(id, patch, adminId = '') {
        const rows = await this.db.execute((0, _drizzleorm.sql)`
      SELECT * FROM aura_showcase_items WHERE id::text = ${String(id)} LIMIT 1
    `);
        const current = rows[0];
        if (!current) throw new _common.NotFoundException('橱窗单品不存在');
        const photos = Array.isArray(patch?.photos) ? patch.photos.filter((x)=>typeof x === 'string' && x.trim()).slice(0, 8) : current.photos || [];
        const sellerProfileId = patch?.sellerId ? await this.resolveSellerProfileId(String(patch.sellerId)) : current.seller_profile_id;
        await this.db.execute((0, _drizzleorm.sql)`
      UPDATE aura_showcase_items SET
        seller_profile_id = ${sellerProfileId},
        category = ${String(patch?.category ?? current.category)},
        title_en = ${String(patch?.titleEn ?? current.title_en)},
        title_zh = ${String(patch?.titleZh ?? current.title_zh)},
        desc_en = ${String(patch?.descEn ?? current.desc_en)},
        desc_zh = ${String(patch?.descZh ?? current.desc_zh)},
        price_aed = ${Number(patch?.priceAED ?? current.price_aed)},
        photos = ${textArray(photos)},
        status = ${String(patch?.status ?? current.status)},
        sort_order = ${Number(patch?.sortOrder ?? current.sort_order)}
      WHERE id = ${current.id}
    `);
        await this.audit(adminId, 'showcase.update', current.id);
        return {
            ok: true
        };
    }
    async adminDeleteShowcase(id, adminId = '') {
        await this.db.execute((0, _drizzleorm.sql)`DELETE FROM aura_showcase_items WHERE id::text = ${String(id)}`);
        await this.audit(adminId, 'showcase.delete', String(id));
        return {
            ok: true
        };
    }
    async audit(adminId, action, target) {
        await this.db.execute((0, _drizzleorm.sql)`
      INSERT INTO aura_audit (admin_id, action, target) VALUES (${adminId || ''}, ${action}, ${target || ''})
    `);
    }
    constructor(db, authService){
        this.db = db;
        this.authService = authService;
        this.riskReady = false;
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