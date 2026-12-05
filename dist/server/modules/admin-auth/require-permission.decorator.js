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
    get REQUIRE_PERMISSION_KEY () {
        return REQUIRE_PERMISSION_KEY;
    },
    get RequirePermission () {
        return RequirePermission;
    }
});
const _common = require("@nestjs/common");
const REQUIRE_PERMISSION_KEY = 'require_permission';
const RequirePermission = (...permissions)=>(0, _common.SetMetadata)(REQUIRE_PERMISSION_KEY, permissions);

//# sourceMappingURL=require-permission.decorator.js.map