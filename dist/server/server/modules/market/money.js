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
    get aedToCents () {
        return aedToCents;
    },
    get centsToAed () {
        return centsToAed;
    },
    get clampCommissionBps () {
        return clampCommissionBps;
    },
    get computeEscrowMoney () {
        return computeEscrowMoney;
    }
});
const _common = require("@nestjs/common");
const _marketplaceinterface = require("../../../shared/marketplace.interface");
function aedToCents(amount) {
    if (amount === null || amount === undefined || amount === '') return 0;
    const n = typeof amount === 'string' ? Number(amount.replace(/,/g, '').trim()) : Number(amount);
    if (!Number.isFinite(n)) {
        throw new _common.BadRequestException('金额无效');
    }
    return Math.round(n * 100);
}
function centsToAed(cents) {
    const safe = Math.trunc(cents);
    const sign = safe < 0 ? '-' : '';
    const abs = Math.abs(safe);
    const aed = Math.floor(abs / 100);
    const fils = abs % 100;
    return `${sign}${aed}.${String(fils).padStart(2, '0')}`;
}
function clampCommissionBps(bps) {
    const v = Math.trunc(Number(bps));
    if (!Number.isFinite(v)) return _marketplaceinterface.DEFAULT_COMMISSION_RATE_BPS;
    return Math.min(_marketplaceinterface.MAX_COMMISSION_RATE_BPS, Math.max(_marketplaceinterface.MIN_COMMISSION_RATE_BPS, v));
}
function computeEscrowMoney(goodsAed, shippingAed, escrowFeeAed, rateBps) {
    const goodsCents = aedToCents(goodsAed);
    const shippingCents = aedToCents(shippingAed);
    const escrowFeeCents = aedToCents(escrowFeeAed);
    if (goodsCents < 0 || shippingCents < 0 || escrowFeeCents < 0) {
        throw new _common.BadRequestException('金额不能为负');
    }
    const commissionCents = Math.round(goodsCents * rateBps / 10000);
    const payoutCents = goodsCents + shippingCents - commissionCents;
    const escrowAmountCents = goodsCents + shippingCents + escrowFeeCents;
    return {
        goodsCents,
        shippingCents,
        escrowFeeCents,
        commissionCents,
        payoutCents,
        escrowAmountCents,
        goodsAmountAed: centsToAed(goodsCents),
        shippingFeeAed: centsToAed(shippingCents),
        escrowFeeAed: centsToAed(escrowFeeCents),
        commissionAed: centsToAed(commissionCents),
        sellerPayoutAed: centsToAed(payoutCents),
        escrowAmountAed: centsToAed(escrowAmountCents)
    };
}

//# sourceMappingURL=money.js.map