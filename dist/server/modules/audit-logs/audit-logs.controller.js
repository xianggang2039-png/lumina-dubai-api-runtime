"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuditLogsController", {
    enumerable: true,
    get: function() {
        return AuditLogsController;
    }
});
const _common = require("@nestjs/common");
const _auditlogsservice = require("./audit-logs.service");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _requirepermissiondecorator = require("../admin-auth/require-permission.decorator");
const _auditlogsdto = require("./audit-logs.dto");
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
let AuditLogsController = class AuditLogsController {
    async getList(query, _req) {
        const params = {
            page: query.page,
            pageSize: query.pageSize,
            adminId: query.adminId,
            module: query.module,
            action: query.action,
            search: query.search
        };
        return this.auditLogsService.getList(params);
    }
    constructor(auditLogsService){
        this.auditLogsService = auditLogsService;
    }
};
_ts_decorate([
    (0, _requirepermissiondecorator.RequirePermission)('audit:view'),
    (0, _common.Get)(),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _auditlogsdto.AuditLogListQueryDto === "undefined" ? Object : _auditlogsdto.AuditLogListQueryDto,
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuditLogsController.prototype, "getList", null);
AuditLogsController = _ts_decorate([
    (0, _common.Controller)('api/admin/audit-logs'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _auditlogsservice.AuditLogsService === "undefined" ? Object : _auditlogsservice.AuditLogsService
    ])
], AuditLogsController);

//# sourceMappingURL=audit-logs.controller.js.map