"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AdminAuthService", {
    enumerable: true,
    get: function() {
        return AdminAuthService;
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
const TOKEN_SECRET = 'lumina-admin-secret';
const SYSTEM_ROLES = [
    {
        name: 'super_admin',
        nameZh: '超级管理员',
        nameAr: 'مدير فائق',
        description: '拥有全部权限，包括员工管理',
        permissions: [
            'dashboard:view',
            'products:view',
            'products:manage',
            'orders:view',
            'orders:manage',
            'orders:refund',
            'orders:refund:approve',
            'staff:view',
            'staff:manage',
            'customers:view',
            'customers:manage',
            'settings:view',
            'categories:view',
            'coupons:view',
            'coupons:manage',
            'reviews:view',
            'reviews:manage',
            'inventory:view',
            'inventory:manage',
            'audit:view',
            'reports:view',
            'market:manage',
            'technicians:view',
            'technicians:manage',
            'bookings:view',
            'bookings:manage'
        ]
    },
    {
        name: 'technician_manager',
        nameZh: '技师管理员',
        nameAr: 'مدير الفنيين',
        description: '技师审核、技师资料与预约管理（不含商品与订单）',
        permissions: [
            'dashboard:view',
            'technicians:view',
            'technicians:manage',
            'bookings:view',
            'bookings:manage',
            'customers:view'
        ]
    },
    {
        name: 'product_admin',
        nameZh: '产品管理员',
        nameAr: 'مدير المنتجات',
        description: '产品管理权限（增删改查产品）',
        permissions: [
            'dashboard:view',
            'products:manage'
        ]
    },
    {
        name: 'order_admin',
        nameZh: '订单管理员',
        nameAr: 'مدير الطلبات',
        description: '订单管理权限（查看/处理订单）',
        permissions: [
            'dashboard:view',
            'orders:manage',
            'bookings:manage',
            'technicians:view',
            'technicians:manage'
        ]
    },
    {
        name: 'data_viewer',
        nameZh: '数据查看员',
        nameAr: 'عارض البيانات',
        description: '仅查看仪表盘（只读）',
        permissions: [
            'dashboard:view'
        ]
    }
];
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
let AdminAuthService = class AdminAuthService {
    async onModuleInit() {
        if (process.env.NODE_ENV === 'production' && process.env.RUN_STARTUP_MIGRATIONS !== 'true') {
            this.logger.log('Admin auth init skipped: RUN_STARTUP_MIGRATIONS is not true');
            return;
        }
        try {
            await this.ensureSystemRoles();
            await this.ensureSuperAdmin();
            this.logger.log('Admin roles and super admin initialized');
        } catch (error) {
            this.logger.error('Failed to initialize admin auth data', error instanceof Error ? error.stack : String(error));
        }
    }
    async ensureSystemRoles() {
        for (const roleDef of SYSTEM_ROLES){
            const existing = await this.db.select({
                id: _schema.adminRoles.id,
                permissions: _schema.adminRoles.permissions
            }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.name, roleDef.name));
            if (existing.length === 0) {
                await this.db.insert(_schema.adminRoles).values({
                    name: roleDef.name,
                    nameZh: roleDef.nameZh,
                    nameAr: roleDef.nameAr,
                    description: roleDef.description,
                    permissions: roleDef.permissions,
                    isSystem: true,
                    isActive: true
                });
                this.logger.log(`Created system role: ${roleDef.name}`);
            } else {
                // 兼容旧数据：系统角色缺新权限 key 时补齐（如 market:manage），不覆盖已有自定义授权
                const current = existing[0].permissions || [];
                const merged = [
                    ...new Set([
                        ...current,
                        ...roleDef.permissions
                    ])
                ];
                if (merged.length !== current.length) {
                    await this.db.update(_schema.adminRoles).set({
                        permissions: merged
                    }).where((0, _drizzleorm.eq)(_schema.adminRoles.id, existing[0].id));
                    this.logger.log(`Backfilled permissions for system role: ${roleDef.name}`);
                }
            }
        }
    }
    async ensureSuperAdmin() {
        const existing = await this.db.select({
            id: _schema.admins.id
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.username, 'admin'));
        if (existing.length > 0) return;
        const superAdminRole = await this.db.select({
            id: _schema.adminRoles.id
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.name, 'super_admin'));
        if (superAdminRole.length === 0) {
            this.logger.error('super_admin role not found, cannot create default admin');
            return;
        }
        const passwordHash = await _bcryptjs.hash('admin123', 10);
        await this.db.insert(_schema.admins).values({
            username: 'admin',
            email: 'admin@lumina.ae',
            passwordHash,
            fullName: 'Super Admin',
            roleId: superAdminRole[0].id,
            isActive: true
        });
        this.logger.log('Created default super admin: admin / admin123');
    }
    async login(dto) {
        if (!dto.username || !dto.password) {
            throw new _common.BadRequestException('用户名和密码不能为空');
        }
        const usernameRaw = dto.username.toLowerCase().trim();
        // 兼容数字手机号型管理员账号：带/不带 971 前缀都能匹配
        const digits = usernameRaw.replace(/^\+/, '').replace(/[^0-9]/g, '');
        const usernameVariants = [
            usernameRaw,
            digits,
            digits.startsWith('971') ? digits.slice(3) : `971${digits}`,
            `+${digits}`
        ];
        const rows = await this.db.select({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            passwordHash: _schema.admins.passwordHash,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt
        }).from(_schema.admins).where((0, _drizzleorm.inArray)(_schema.admins.username, [
            ...new Set(usernameVariants)
        ]));
        if (rows.length === 0) {
            throw new _common.UnauthorizedException('用户名或密码错误');
        }
        const row = rows[0];
        if (!row.isActive) {
            throw new _common.UnauthorizedException('账号已被禁用');
        }
        const valid = await _bcryptjs.compare(dto.password, row.passwordHash);
        if (!valid) {
            throw new _common.UnauthorizedException('用户名或密码错误');
        }
        const roleRows = await this.db.select({
            id: _schema.adminRoles.id,
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr,
            permissions: _schema.adminRoles.permissions,
            isActive: _schema.adminRoles.isActive
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, row.roleId));
        if (roleRows.length === 0 || !roleRows[0].isActive) {
            throw new _common.ForbiddenException('角色已失效');
        }
        const role = roleRows[0];
        await this.db.update(_schema.admins).set({
            lastLoginAt: new Date()
        }).where((0, _drizzleorm.eq)(_schema.admins.id, row.id));
        const admin = mapAdminRow({
            ...row,
            roleName: role.name,
            roleNameZh: role.nameZh,
            roleNameAr: role.nameAr
        });
        const token = this.generateToken(row.id);
        return {
            admin,
            token,
            permissions: role.permissions
        };
    }
    verifyToken(token) {
        try {
            const [payloadB64, sigB64] = token.split('.');
            if (!payloadB64 || !sigB64) return null;
            const payload = JSON.parse(Buffer.from(payloadB64, 'base64').toString());
            const adminId = payload.adminId;
            if (!adminId) return null;
            const expectedSig = Buffer.from(adminId + ':' + TOKEN_SECRET).toString('base64');
            if (sigB64 !== expectedSig) return null;
            return adminId;
        } catch  {
            return null;
        }
    }
    async getAdminWithPermissions(adminId) {
        const rows = await this.db.select({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt,
            roleIdFromRole: _schema.adminRoles.id,
            roleName: _schema.adminRoles.name,
            roleNameZh: _schema.adminRoles.nameZh,
            roleNameAr: _schema.adminRoles.nameAr,
            roleDescription: _schema.adminRoles.description,
            rolePermissions: _schema.adminRoles.permissions,
            roleIsSystem: _schema.adminRoles.isSystem,
            roleIsActive: _schema.adminRoles.isActive
        }).from(_schema.admins).innerJoin(_schema.adminRoles, (0, _drizzleorm.eq)(_schema.admins.roleId, _schema.adminRoles.id)).where((0, _drizzleorm.eq)(_schema.admins.id, adminId));
        if (rows.length === 0) return null;
        const row = rows[0];
        const admin = mapAdminRow({
            id: row.id,
            username: row.username,
            email: row.email,
            fullName: row.fullName,
            roleId: row.roleId,
            isActive: row.isActive,
            lastLoginAt: row.lastLoginAt,
            createdAt: row.createdAt,
            roleName: row.roleName,
            roleNameZh: row.roleNameZh,
            roleNameAr: row.roleNameAr
        });
        const role = mapRoleRow({
            id: row.roleIdFromRole,
            name: row.roleName,
            nameZh: row.roleNameZh,
            nameAr: row.roleNameAr,
            description: row.roleDescription,
            permissions: row.rolePermissions,
            isSystem: row.roleIsSystem,
            isActive: row.roleIsActive
        });
        return {
            admin,
            role,
            permissions: role.permissions
        };
    }
    async getAdminById(id) {
        const rows = await this.db.select({
            id: _schema.admins.id,
            username: _schema.admins.username,
            email: _schema.admins.email,
            fullName: _schema.admins.fullName,
            roleId: _schema.admins.roleId,
            isActive: _schema.admins.isActive,
            lastLoginAt: _schema.admins.lastLoginAt,
            createdAt: _schema.admins.createdAt
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.id, id));
        if (rows.length === 0) return null;
        return mapAdminRow(rows[0]);
    }
    hasPermission(perms, required) {
        if (perms.includes(required)) return true;
        const [module] = required.split(':');
        const managePerm = `${module}:manage`;
        return perms.includes(managePerm);
    }
    async listAdmins(page = 1, pageSize = 10, search) {
        const offset = (page - 1) * pageSize;
        const whereConditions = [];
        if (search) {
            const searchTerm = `%${search}%`;
            whereConditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.admins.username, searchTerm), (0, _drizzleorm.ilike)(_schema.admins.fullName, searchTerm), (0, _drizzleorm.ilike)(_schema.admins.email, searchTerm)));
        }
        const whereClause = whereConditions.length > 0 ? (0, _drizzleorm.and)(...whereConditions) : undefined;
        const [countResult, rows] = await Promise.all([
            this.db.select({
                count: (0, _drizzleorm.count)()
            }).from(_schema.admins).where(whereClause),
            this.db.select({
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
            }).from(_schema.admins).leftJoin(_schema.adminRoles, (0, _drizzleorm.eq)(_schema.admins.roleId, _schema.adminRoles.id)).where(whereClause).orderBy((0, _drizzleorm.desc)(_schema.admins.createdAt)).limit(pageSize).offset(offset)
        ]);
        const total = Number(countResult[0]?.count ?? 0);
        const items = rows.map((row)=>mapAdminRow(row));
        return {
            items,
            total,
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
            throw new _common.BadRequestException('用户名、密码、姓名和角色不能为空');
        }
        if (dto.password.length < 6) {
            throw new _common.BadRequestException('密码至少6位');
        }
        const existing = await this.db.select({
            id: _schema.admins.id
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.username, dto.username));
        if (existing.length > 0) {
            throw new _common.ConflictException('用户名已存在');
        }
        const roleExists = await this.db.select({
            id: _schema.adminRoles.id
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, dto.roleId));
        if (roleExists.length === 0) {
            throw new _common.BadRequestException('角色不存在');
        }
        const passwordHash = await _bcryptjs.hash(dto.password, 10);
        const inserted = await this.db.insert(_schema.admins).values({
            username: dto.username,
            email: dto.email ?? null,
            passwordHash,
            fullName: dto.fullName,
            roleId: dto.roleId,
            isActive: dto.isActive ?? true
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
        const role = await this.db.select({
            id: _schema.adminRoles.id,
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, dto.roleId));
        return mapAdminRow({
            ...inserted[0],
            roleName: role[0]?.name,
            roleNameZh: role[0]?.nameZh ?? undefined,
            roleNameAr: role[0]?.nameAr ?? undefined
        });
    }
    async updateAdmin(id, dto) {
        const existing = await this.db.select({
            id: _schema.admins.id,
            roleId: _schema.admins.roleId
        }).from(_schema.admins).where((0, _drizzleorm.eq)(_schema.admins.id, id));
        if (existing.length === 0) {
            throw new _common.NotFoundException('管理员不存在');
        }
        const patch = {};
        if (dto.email !== undefined) patch.email = dto.email || null;
        if (dto.fullName !== undefined) patch.fullName = dto.fullName;
        if (dto.roleId !== undefined) {
            const roleExists = await this.db.select({
                id: _schema.adminRoles.id
            }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, dto.roleId));
            if (roleExists.length === 0) {
                throw new _common.BadRequestException('角色不存在');
            }
            patch.roleId = dto.roleId;
        }
        if (dto.isActive !== undefined) patch.isActive = dto.isActive;
        if (dto.password !== undefined) {
            if (dto.password.length < 6) {
                throw new _common.BadRequestException('密码至少6位');
            }
            patch.passwordHash = await _bcryptjs.hash(dto.password, 10);
        }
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
        const role = await this.db.select({
            id: _schema.adminRoles.id,
            name: _schema.adminRoles.name,
            nameZh: _schema.adminRoles.nameZh,
            nameAr: _schema.adminRoles.nameAr
        }).from(_schema.adminRoles).where((0, _drizzleorm.eq)(_schema.adminRoles.id, updated[0].roleId));
        return mapAdminRow({
            ...updated[0],
            roleName: role[0]?.name,
            roleNameZh: role[0]?.nameZh ?? undefined,
            roleNameAr: role[0]?.nameAr ?? undefined
        });
    }
    async toggleAdminActive(id, isActive) {
        return this.updateAdmin(id, {
            isActive
        });
    }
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
        }).from(_schema.adminRoles).orderBy(_schema.adminRoles.name);
        return rows.map((row)=>mapRoleRow(row));
    }
    generateToken(adminId) {
        const payload = Buffer.from(JSON.stringify({
            adminId,
            iat: Date.now()
        })).toString('base64');
        const sig = Buffer.from(adminId + ':' + TOKEN_SECRET).toString('base64');
        return `${payload}.${sig}`;
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(AdminAuthService.name);
    }
};
AdminAuthService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], AdminAuthService);

//# sourceMappingURL=admin-auth.service.js.map