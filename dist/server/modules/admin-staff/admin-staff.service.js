"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AdminStaffService", {
    enumerable: true,
    get: function() {
        return AdminStaffService;
    }
});
const _common = require("@nestjs/common");
const _databasemodule = require("../../database/database.module");
const _drizzleorm = require("drizzle-orm");
const _bcryptjs = /*#__PURE__*/ _interop_require_wildcard(require("bcryptjs"));
const _schema = require("../../database/schema");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
function mapRoleRow(row) {
    return {
        id: row.id,
        name: row.name,
        nameZh: row.nameZh || row.name,
        nameAr: row.nameAr || row.name,
        description: row.description,
        permissions: row.permissions,
        isSystem: row.isSystem,
        isActive: row.isActive
    };
}
function mapAdminRow(row) {
    return {
        id: row.id,
        username: row.username,
        email: row.email,
        fullName: row.fullName,
        roleId: row.roleId,
        roleName: row.roleName,
        roleNameZh: row.roleNameZh,
        roleNameAr: row.roleNameAr,
        isActive: row.isActive,
        lastLoginAt: row.lastLoginAt ? row.lastLoginAt.toISOString() : null,
        createdAt: row.createdAt.toISOString()
    };
}
let AdminStaffService = class AdminStaffService {
    // ---- Roles ----
    async listRoles() {
        const rows = await this.db.select({
            id: _schema.adminRoles.id,
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr,
            description: _schema.adminRoles.description,
            permissions: _schema.adminRoles.permissions,
            isSystem: _schema.adminRoles.isSystem,
            isActive: _schema.adminRoles.isActive
        }).from(_schema.adminRoles).orderBy(_schema.adminRoles.isSystem, _schema.adminRoles.name);
        return rows.map(mapRoleRow);
    }
    async getRole(id) {
        const rows = await this.db.select({
            id: _schema.adminRoles.id,
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr,
            description: _schema.adminRoles.description,
            permissions: _schema.adminRoles.permissions,
            isSystem: _schema.adminRoles.isSystem,
            isActive: _schema.adminRoles.isActive
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, id));
        if (rows.length === 0) {
            throw new _common.NotFoundException('角色不存在');
        }
        return mapRoleRow(rows[0]);
    }
    async createRole(dto) {
        const existing = await this.db.select({
            id: _schema.adminRoles.id
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.name, dto.name.trim()));
        if (existing.length > 0) {
            throw new _common.ConflictException('角色名称已存在');
        }
        const inserted = await this.db.insert(_schema.adminRoles).values({
            name: dto.name.trim(),
            nameZh: dto.nameZh || dto.name,
            nameAr: dto.nameAr || dto.name,
            description: dto.description || null,
            permissions: dto.permissions,
            isSystem: false,
            isActive: true
        }).returning({
            id: _schema.adminRoles.id,
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr,
            description: _schema.adminRoles.description,
            permissions: _schema.adminRoles.permissions,
            isSystem: _schema.adminRoles.isSystem,
            isActive: _schema.adminRoles.isActive
        });
        return mapRoleRow(inserted[0]);
    }
    async updateRole(id, dto) {
        const existing = await this.db.select({
            id: _schema.adminRoles.id,
            isSystem: _schema.adminRoles.isSystem,
            name: _schema.adminRoles.name
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, id));
        if (existing.length === 0) {
            throw new _common.NotFoundException('角色不存在');
        }
        const isSystem = existing[0].isSystem;
        if (isSystem && (dto.name !== undefined || dto.permissions !== undefined)) {
            throw new _common.BadRequestException('系统角色不允许修改名称和权限');
        }
        const patch = {};
        if (dto.name !== undefined) patch.name = dto.name.trim();
        if (dto.nameZh !== undefined) patch.nameZh = dto.nameZh;
        if (dto.nameAr !== undefined) patch.nameAr = dto.nameAr;
        if (dto.description !== undefined) patch.description = dto.description;
        if (dto.permissions !== undefined) patch.permissions = dto.permissions;
        if (dto.isActive !== undefined) patch.isActive = dto.isActive;
        if (Object.keys(patch).length === 0) {
            throw new _common.BadRequestException('未提供可更新字段');
        }
        if (dto.name !== undefined) {
            const nameConflict = await this.db.select({
                id: _schema.adminRoles.id
            }).from(_schema.adminRoles).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.adminRoles.name, dto.name.trim()), (0, _drizzleorm.sql)`${_schema.adminRoles.id} != ${id}`));
            if (nameConflict.length > 0) {
                throw new _common.ConflictException('角色名称已存在');
            }
        }
        const updated = await this.db.update(_schema.adminRoles).set(patch).where((0, _drizzleorm.eq)(_schema.adminRoles.id, id)).returning({
            id: _schema.adminRoles.id,
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr,
            description: _schema.adminRoles.description,
            permissions: _schema.adminRoles.permissions,
            isSystem: _schema.adminRoles.isSystem,
            isActive: _schema.adminRoles.isActive
        });
        return mapRoleRow(updated[0]);
    }
    async deleteRole(id) {
        const existing = await this.db.select({
            id: _schema.adminRoles.id,
            isSystem: _schema.adminRoles.isSystem
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, id));
        if (existing.length === 0) {
            throw new _common.NotFoundException('角色不存在');
        }
        if (existing[0].isSystem) {
            throw new _common.BadRequestException('系统角色不允许删除');
        }
        const usingAdmins = await this.db.select({
            id: _schema.admins.id
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.roleId, id)).limit(1);
        if (usingAdmins.length > 0) {
            throw new _common.BadRequestException('该角色下仍有员工，无法删除');
        }
        await this.db.delete(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, id));
    }
    // ---- Admins ----
    async listAdmins(params) {
        const page = params.page || 1;
        const pageSize = params.pageSize || 20;
        const conditions = [];
        if (params.search) {
            const searchTerm = `%${params.search}%`;
            conditions.push((0, _drizzleorm.sql)`(${_schema.admins.username} ILIKE ${searchTerm} OR ${_schema.admins.fullName} ILIKE ${searchTerm} OR ${_schema.admins.email} ILIKE ${searchTerm})`);
        }
        if (params.roleId) conditions.push((0, _drizzleorm.eq)(_schema.admins.roleId, params.roleId));
        if (params.isActive !== undefined) conditions.push((0, _drizzleorm.eq)(_schema.admins.isActive, params.isActive));
        const whereClause = conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined;
        const baseQuery = this.db.select({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt,
            roleName: _schema.adminRoles.name,
            roleNameZh: _schema.adminRoles.nameZh,
            roleNameAr: _schema.adminRoles.nameAr
        }).from(_schema.admins).leftJoin(_schema.adminRoles, (0, _drizzleorm.eq)(_schema.admins.roleId, _schema.adminRoles.id)).where(whereClause);
        const [countResult, items] = await Promise.all([
            this.db.select({
                count: (0, _drizzleorm.count)()
            }).from(_schema.admins).where(whereClause),
            baseQuery.orderBy((0, _drizzleorm.desc)(_schema.admins.createdAt)).limit(pageSize).offset((page - 1) * pageSize)
        ]);
        return {
            items: items.map(mapAdminRow),
            total: Number(countResult[0].count),
            page,
            pageSize
        };
    }
    async getAdmin(id) {
        const rows = await this.db.select({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt,
            roleName: _schema.adminRoles.name,
            roleNameZh: _schema.adminRoles.nameZh,
            roleNameAr: _schema.adminRoles.nameAr
        }).from(_schema.admins).leftJoin(_schema.adminRoles, (0, _drizzleorm.eq)(_schema.admins.roleId, _schema.adminRoles.id)).where((0, _drizzleorm.eq)(_schema.admins.id, id));
        if (rows.length === 0) {
            throw new _common.NotFoundException('管理员不存在');
        }
        return mapAdminRow(rows[0]);
    }
    async createAdmin(dto) {
        if (!dto.username || !dto.password || !dto.fullName || !dto.roleId) {
            throw new _common.BadRequestException('用户名、密码、姓名、角色不能为空');
        }
        if (dto.password.length < 6) {
            throw new _common.BadRequestException('密码至少6位');
        }
        const existing = await this.db.select({
            id: _schema.admins.id
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.username, dto.username.toLowerCase().trim()));
        if (existing.length > 0) {
            throw new _common.ConflictException('用户名已存在');
        }
        const roleCheck = await this.db.select({
            id: _schema.adminRoles.id
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, dto.roleId));
        if (roleCheck.length === 0) {
            throw new _common.BadRequestException('角色不存在');
        }
        const passwordHash = await _bcryptjs.hash(dto.password, 10);
        const inserted = await this.db.insert(_schema.admins).values({
            username: dto.username.toLowerCase().trim(),
            email: dto.email?.toLowerCase().trim() || null,
            passwordHash,
            fullName: dto.fullName,
            roleId: dto.roleId,
            isActive: dto.isActive !== false
        }).returning({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt
        });
        const admin = mapAdminRow(inserted[0]);
        const roleRows = await this.db.select({
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, admin.roleId));
        if (roleRows.length > 0) {
            admin.roleName = roleRows[0].name;
            admin.roleNameZh = roleRows[0].nameZh ?? undefined;
            admin.roleNameAr = roleRows[0].nameAr ?? undefined;
        }
        return admin;
    }
    async updateAdmin(id, dto) {
        const existing = await this.db.select({
            id: _schema.admins.id,
            username: _schema.admins.username
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.id, id));
        if (existing.length === 0) {
            throw new _common.NotFoundException('管理员不存在');
        }
        const patch = {};
        if (dto.email !== undefined) patch.email = dto.email?.toLowerCase().trim() || null;
        if (dto.fullName !== undefined) patch.fullName = dto.fullName;
        if (dto.roleId !== undefined) patch.roleId = dto.roleId;
        if (dto.isActive !== undefined) patch.isActive = dto.isActive;
        // password intentionally excluded from general update — use resetPassword
        if (Object.keys(patch).length === 0) {
            throw new _common.BadRequestException('未提供可更新字段');
        }
        const updated = await this.db.update(_schema.admins).set(patch).where((0, _drizzleorm.eq)(_schema.admins.id, id)).returning({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt
        });
        const admin = mapAdminRow(updated[0]);
        const roleRows = await this.db.select({
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, admin.roleId));
        if (roleRows.length > 0) {
            admin.roleName = roleRows[0].name;
            admin.roleNameZh = roleRows[0].nameZh ?? undefined;
            admin.roleNameAr = roleRows[0].nameAr ?? undefined;
        }
        return admin;
    }
    async deleteAdmin(id, currentAdminId) {
        const existing = await this.db.select({
            id: _schema.admins.id,
            roleId: _schema.admins.roleId
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.id, id));
        if (existing.length === 0) {
            throw new _common.NotFoundException('管理员不存在');
        }
        if (id === currentAdminId) {
            throw new _common.BadRequestException('不能删除自己');
        }
        const roleRows = await this.db.select({
            isSystem: _schema.adminRoles.isSystem,
            name: _schema.adminRoles.name
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, existing[0].roleId));
        if (roleRows.length > 0 && roleRows[0].isSystem && roleRows[0].name === 'Super Admin') {
            throw new _common.ForbiddenException('不能删除系统管理员');
        }
        await this.db.delete(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.id, id));
    }
    async resetPassword(id, newPassword) {
        if (!newPassword || newPassword.length < 6) {
            throw new _common.BadRequestException('密码至少6位');
        }
        const existing = await this.db.select({
            id: _schema.admins.id
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.id, id));
        if (existing.length === 0) {
            throw new _common.NotFoundException('管理员不存在');
        }
        const passwordHash = await _bcryptjs.hash(newPassword, 10);
        const updated = await this.db.update(_schema.admins).set({
            passwordHash
        }).where((0, _drizzleorm.eq)(_schema.admins.id, id)).returning({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt
        });
        const admin = mapAdminRow(updated[0]);
        const roleRows = await this.db.select({
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, admin.roleId));
        if (roleRows.length > 0) {
            admin.roleName = roleRows[0].name;
            admin.roleNameZh = roleRows[0].nameZh ?? undefined;
            admin.roleNameAr = roleRows[0].nameAr ?? undefined;
        }
        return admin;
    }
    async toggleActive(id) {
        const existing = await this.db.select({
            id: _schema.admins.id,
            isActive: _schema.admins.isActive
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.id, id));
        if (existing.length === 0) {
            throw new _common.NotFoundException('管理员不存在');
        }
        const newIsActive = !existing[0].isActive;
        const updated = await this.db.update(_schema.admins).set({
            isActive: newIsActive
        }).where((0, _drizzleorm.eq)(_schema.admins.id, id)).returning({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt
        });
        const admin = mapAdminRow(updated[0]);
        const roleRows = await this.db.select({
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, admin.roleId));
        if (roleRows.length > 0) {
            admin.roleName = roleRows[0].name;
            admin.roleNameZh = roleRows[0].nameZh ?? undefined;
            admin.roleNameAr = roleRows[0].nameAr ?? undefined;
        }
        return admin;
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(AdminStaffService.name);
    }
};
AdminStaffService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], AdminStaffService);

//# sourceMappingURL=admin-staff.service.js.map