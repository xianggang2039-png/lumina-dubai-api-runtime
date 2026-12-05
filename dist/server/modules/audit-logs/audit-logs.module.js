"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuditLogsModule", {
    enumerable: true,
    get: function() {
        return AuditLogsModule;
    }
});
const _common = require("@nestjs/common");
const _auditlogscontroller = require("./audit-logs.controller");
const _auditlogsservice = require("./audit-logs.service");
const _adminauthmodule = require("../admin-auth/admin-auth.module");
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
let AuditLogsModule = class AuditLogsModule {
};
AuditLogsModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _adminauthmodule.AdminAuthModule
        ],
        controllers: [
            _auditlogscontroller.AuditLogsController
        ],
        providers: [
            _auditlogsservice.AuditLogsService
        ],
        exports: [
            _auditlogsservice.AuditLogsService
        ]
    })
], AuditLogsModule);

//# sourceMappingURL=audit-logs.module.js.map