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
    get AURA_CONTACT_RULES () {
        return AURA_CONTACT_RULES;
    },
    get AURA_NON_MEMBER_MESSAGE_LIMIT () {
        return AURA_NON_MEMBER_MESSAGE_LIMIT;
    },
    get AURA_PROMOS () {
        return AURA_PROMOS;
    },
    get AURA_SELLER_PRICES () {
        return AURA_SELLER_PRICES;
    },
    get AURA_VIP_CREDITS () {
        return AURA_VIP_CREDITS;
    },
    get AURA_VIP_DAYS () {
        return AURA_VIP_DAYS;
    },
    get AURA_VIP_PRICES () {
        return AURA_VIP_PRICES;
    },
    get inspectAuraMessage () {
        return inspectAuraMessage;
    }
});
const AURA_VIP_PRICES = {
    monthly: 99,
    quarterly: 199,
    yearly: 599,
    // 兼容旧客户端
    silver: 49,
    gold: 129,
    diamond: 299
};
const AURA_VIP_CREDITS = {
    monthly: 150,
    quarterly: 400,
    yearly: 1000,
    silver: 150,
    gold: 400,
    diamond: 1000
};
const AURA_VIP_DAYS = {
    monthly: 30,
    quarterly: 90,
    yearly: 365,
    silver: 30,
    gold: 90,
    diamond: 365
};
const AURA_SELLER_PRICES = {
    silver: 99,
    gold: 199
};
const AURA_PROMOS = {
    NOIR20: 0.2,
    AURA20: 0.2
};
const AURA_NON_MEMBER_MESSAGE_LIMIT = 3;
const AURA_CONTACT_RULES = [
    {
        id: 'phone_digits',
        label: 'Phone / Digit Sequence',
        regex: /(?:\+?\d[\d\s\-().]{4,}\d)/i
    },
    {
        id: 'email_addr',
        label: 'Email Address',
        regex: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
    },
    {
        id: 'social_apps',
        label: 'Social / IM Handle',
        regex: /\b(?:wechat|we\s*chat|vx|v信|wx|whatsapp|whats\s*app|telegram|tg|instagram|ins|ig|snapchat|snap|tiktok|douyin|抖音|discord|qq|skype|line|kakaotalk)\b/i
    },
    {
        id: 'handle_or_link',
        label: '@Handle or URL / Link',
        regex: /(?:@[a-z0-9_.-]{2,}|https?:\/\/|www\.|\b[a-z0-9-]+\.(?:com|net|org|io|ae|cn|uk|jp|kr|sg|de|fr|ch|co|me)\b)/i
    },
    {
        id: 'contact_cn_en',
        label: 'Contact Solicitation',
        regex: /(?:加我|留个?号|联系方式|微信号|手机号|电话号|二维码|扫码|私聊外|换号|dm\s*me|text\s*me|call\s*me|add\s*me\s*on)/i
    }
];
function inspectAuraMessage(raw) {
    const text = String(raw || '').trim();
    for (const rule of AURA_CONTACT_RULES){
        if (rule.regex.test(text)) {
            return {
                blocked: true,
                ruleId: rule.id,
                ruleLabel: rule.label
            };
        }
    }
    return {
        blocked: false,
        ruleId: null,
        ruleLabel: null
    };
}

//# sourceMappingURL=aura.constants.js.map