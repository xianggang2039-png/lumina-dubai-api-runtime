"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuditLogsService", {
    enumerable: true,
    get: function() {
        return AuditLogsService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../database/schema");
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
let AuditLogsService = class AuditLogsService {
    async log(adminId, adminName, action, module, targetType, targetId, details, ipAddress) {
        await this.db.insert(_schema.auditLogs).values({
            adminId: adminId ?? null,
            adminName: adminName ?? null,
            action,
            module,
            targetType: targetType ?? null,
            targetId: targetId ?? null,
            details: details ?? null,
            ipAddress: ipAddress ?? null
        });
    }
    async getList(params) {
        const page = params.page ?? 1;
        const pageSize = params.pageSize ?? 20;
        const offset = (page - 1) * pageSize;
        const conditions = [];
        if (params.adminId) {
            conditions.push((0, _drizzleorm.eq)(_schema.auditLogs.adminId, params.adminId));
        }
        if (params.module) {
            conditions.push((0, _drizzleorm.eq)(_schema.auditLogs.module, params.module));
        }
        if (params.action) {
            conditions.push((0, _drizzleorm.eq)(_schema.auditLogs.action, params.action));
        }
        if (params.search) {
            const searchTerm = `%${params.search}%`;
            conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.auditLogs.adminName, searchTerm), (0, _drizzleorm.ilike)(_schema.auditLogs.details, searchTerm)));
        }
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const baseQuery = whereClause ? this.db.select().from(_schema.auditLogs).where(whereClause) : this.db.select().from(_schema.auditLogs);
        const [countResult, rows] = await Promise.all([
            this.db.select({
                count: (0, _drizzleorm.count)()
            }).from(_schema.auditLogs).where(whereClause),
            baseQuery.orderBy((0, _drizzleorm.desc)(_schema.auditLogs.createdAt)).limit(pageSize).offset(offset)
        ]);
        const total = Number(countResult[0]?.count ?? 0);
        const items = rows.map((row)=>({
                id: row.id,
                adminId: row.adminId ?? null,
                adminName: row.adminName ?? null,
                action: row.action,
                module: row.module,
                targetType: row.targetType ?? null,
                targetId: row.targetId ?? null,
                ipAddress: row.ipAddress ?? null,
                details: row.details ?? null,
                createdAt: row.createdAt.toISOString()
            }));
        return {
            items,
            total,
            page,
            pageSize
        };
    }
    constructor(db){
        this.db = db;
    }
};
AuditLogsService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], AuditLogsService);

//# sourceMappingURL=audit-logs.service.js.map