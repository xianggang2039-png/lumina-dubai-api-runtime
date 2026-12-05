"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AdminAuthModule", {
    enumerable: true,
    get: function() {
        return AdminAuthModule;
    }
});
const _common = require("@nestjs/common");
const _adminauthcontroller = require("./admin-auth.controller");
const _adminauthservice = require("./admin-auth.service");
const _adminauthguard = require("./admin-auth.guard");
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
let AdminAuthModule = class AdminAuthModule {
};
AdminAuthModule = _ts_decorate([
    (0, _common.Global)(),
    (0, _common.Module)({
        controllers: [
            _adminauthcontroller.AdminAuthController
        ],
        providers: [
            _adminauthservice.AdminAuthService,
            _adminauthguard.AdminAuthGuard
        ],
        exports: [
            _adminauthservice.AdminAuthService,
            _adminauthguard.AdminAuthGuard
        ]
    })
], AdminAuthModule);

//# sourceMappingURL=admin-auth.module.js.map