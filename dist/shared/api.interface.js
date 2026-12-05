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
    get COUPON_STATUS_LABELS () {
        return COUPON_STATUS_LABELS;
    },
    get COUPON_TYPES () {
        return COUPON_TYPES;
    },
    get CUSTOMER_STATUSES () {
        return CUSTOMER_STATUSES;
    },
    get INVENTORY_CHANGE_TYPES () {
        return INVENTORY_CHANGE_TYPES;
    },
    get REVIEW_STATUSES () {
        return REVIEW_STATUSES;
    }
});
const COUPON_TYPES = [
    'fixed',
    'percentage'
];
const COUPON_STATUS_LABELS = {
    fixed: '固定金额',
    percentage: '折扣百分比'
};
const REVIEW_STATUSES = [
    'pending',
    'approved',
    'rejected'
];
const INVENTORY_CHANGE_TYPES = [
    'purchase_in',
    'sale_out',
    'adjust',
    'return',
    'loss'
];
const CUSTOMER_STATUSES = [
    'active',
    'disabled'
];

//# sourceMappingURL=api.interface.js.map