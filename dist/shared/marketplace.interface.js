/**
 * 中国货源 + 供求撮合 + 平台担保（Escrow）共享契约。
 *
 * 前后端唯一事实来源：client 与 server 都只从本文件 import 类型与常量，
 * 不得各自复制一份。新增字段必须先改本文件，再改两端实现。
 */ /* ------------------------------------------------------------------ */ /* 类目                                                                */ /* ------------------------------------------------------------------ */ "use strict";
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
    get DEFAULT_COMMISSION_RATE_BPS () {
        return DEFAULT_COMMISSION_RATE_BPS;
    },
    get DEFAULT_INSPECTION_DAYS () {
        return DEFAULT_INSPECTION_DAYS;
    },
    get DEFAULT_POST_TTL_DAYS () {
        return DEFAULT_POST_TTL_DAYS;
    },
    get ESCROW_FLOW () {
        return ESCROW_FLOW;
    },
    get ESCROW_HELD_STATUSES () {
        return ESCROW_HELD_STATUSES;
    },
    get ESCROW_STATUS_LABELS () {
        return ESCROW_STATUS_LABELS;
    },
    get MARKET_API () {
        return MARKET_API;
    },
    get MARKET_POST_TYPE_LABELS () {
        return MARKET_POST_TYPE_LABELS;
    },
    get MAX_COMMISSION_RATE_BPS () {
        return MAX_COMMISSION_RATE_BPS;
    },
    get MIN_COMMISSION_RATE_BPS () {
        return MIN_COMMISSION_RATE_BPS;
    },
    get OTP_TTL_SECONDS () {
        return OTP_TTL_SECONDS;
    }
});
const ESCROW_FLOW = {
    created: [
        'awaiting_payment',
        'cancelled'
    ],
    awaiting_payment: [
        'funds_held',
        'cancelled'
    ],
    funds_held: [
        'supplier_shipped',
        'disputed',
        'refunded',
        'cancelled'
    ],
    supplier_shipped: [
        'in_transit',
        'disputed'
    ],
    in_transit: [
        'delivered',
        'disputed'
    ],
    delivered: [
        'buyer_confirmed',
        'disputed',
        'disputed'
    ],
    buyer_confirmed: [
        'released',
        'disputed'
    ],
    released: [],
    disputed: [
        'released',
        'refunded'
    ],
    refunded: [],
    cancelled: []
};
const ESCROW_HELD_STATUSES = [
    'funds_held',
    'supplier_shipped',
    'in_transit',
    'delivered',
    'buyer_confirmed',
    'disputed'
];
const DEFAULT_COMMISSION_RATE_BPS = 500;
const MIN_COMMISSION_RATE_BPS = 100; // 1%
const MAX_COMMISSION_RATE_BPS = 1500; // 15%
const DEFAULT_INSPECTION_DAYS = 7;
const DEFAULT_POST_TTL_DAYS = 60;
const OTP_TTL_SECONDS = 600;
const MARKET_POST_TYPE_LABELS = {
    supply: {
        zh: '供货',
        en: 'Supply',
        ar: 'توريد'
    },
    demand: {
        zh: '求购',
        en: 'Buying Request',
        ar: 'طلب شراء'
    }
};
const ESCROW_STATUS_LABELS = {
    created: {
        zh: '已创建',
        en: 'Created',
        ar: 'تم الإنشاء'
    },
    awaiting_payment: {
        zh: '待付款托管',
        en: 'Awaiting escrow payment',
        ar: 'بانتظار دفع الضمان'
    },
    funds_held: {
        zh: '平台已托管货款',
        en: 'Funds held by platform',
        ar: 'الأموال محتجزة لدى المنصة'
    },
    supplier_shipped: {
        zh: '供应商已发货',
        en: 'Supplier shipped',
        ar: 'تم شحن المورد'
    },
    in_transit: {
        zh: '运输中',
        en: 'In transit',
        ar: 'قيد النقل'
    },
    delivered: {
        zh: '已送达待验货',
        en: 'Delivered – inspection',
        ar: 'تم التسليم - فحص'
    },
    buyer_confirmed: {
        zh: '买家已确认',
        en: 'Buyer confirmed',
        ar: 'أكد المشتري'
    },
    released: {
        zh: '货款已放给卖家',
        en: 'Released to seller',
        ar: 'تم تحرير المبلغ للبائع'
    },
    disputed: {
        zh: '纠纷处理中',
        en: 'Dispute in review',
        ar: 'نزاع قيد المراجعة'
    },
    refunded: {
        zh: '已退款',
        en: 'Refunded',
        ar: 'تم الاسترداد'
    },
    cancelled: {
        zh: '已取消',
        en: 'Cancelled',
        ar: 'ملغى'
    }
};
const MARKET_API = {
    categories: '/market/categories',
    posts: '/market/posts',
    post: (id)=>`/market/posts/${id}`,
    quotes: '/market/quotes',
    quote: (id)=>`/market/quotes/${id}`,
    escrowOrders: '/market/escrow',
    escrowOrder: (no)=>`/market/escrow/${no}`,
    escrowAction: (no)=>`/market/escrow/${no}/action`,
    escrowTrack: '/market/escrow/track',
    otpRequest: '/auth/phone/request',
    otpVerify: '/auth/phone/verify',
    admin: {
        stats: '/admin/market/stats',
        posts: '/admin/market/posts',
        approve: (id)=>`/admin/market/posts/${id}/approve`,
        reject: (id)=>`/admin/market/posts/${id}/reject`,
        update: (id)=>`/admin/market/posts/${id}`,
        escrows: '/admin/market/escrows',
        disputes: '/admin/market/disputes',
        commission: '/admin/market/commission'
    }
};

//# sourceMappingURL=marketplace.interface.js.map