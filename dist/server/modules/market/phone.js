/**
 * 手机号规范化到 E.164（+ 开头，仅数字）。
 * - 兼容 00 国际前缀、本地 0 开头（默认阿联酋 971）、空格/横线/括号；
 * - 无法识别时返回空串，由调用方判空拒绝。
 */ "use strict";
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
    get normalizePhone () {
        return normalizePhone;
    },
    get samePhone () {
        return samePhone;
    }
});
function normalizePhone(raw) {
    if (!raw) return '';
    let s = String(raw).trim().replace(/[\s().-]/g, '');
    if (!s) return '';
    if (s.startsWith('00')) s = '+' + s.slice(2);
    if (s.startsWith('+')) {
        const digits = s.slice(1).replace(/[^0-9]/g, '');
        return digits ? '+' + digits : '';
    }
    const digits = s.replace(/[^0-9]/g, '');
    if (!digits) return '';
    // 阿联酋本地号：05xxxxxxxx → +9715xxxxxxxx
    if (digits.startsWith('0')) {
        return '+971' + digits.slice(1);
    }
    return '+' + digits;
}
function samePhone(a, b) {
    return normalizePhone(a) === normalizePhone(b) && normalizePhone(a) !== '';
}

//# sourceMappingURL=phone.js.map