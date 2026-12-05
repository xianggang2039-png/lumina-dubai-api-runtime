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
    get REQUIRE_PERMISSIONS_KEY () {
        return REQUIRE_PERMISSIONS_KEY;
    },
    get RequirePermissions () {
        return RequirePermissions;
    }
});
const _common = require("@nestjs/common");
const REQUIRE_PERMISSIONS_KEY = 'requirePermissions';
const RequirePermissions = (...permissions)=>(0, _common.SetMetadata)(REQUIRE_PERMISSIONS_KEY, permissions);

//# sourceMappingURL=require-permissions.decorator.js.map